import Vue from "vue"
import Vuex from "vuex"

import * as uniqueId from "./modules/uniqueId"
import * as pageData from "./modules/pageData"

import * as exams from "./modules/setting/exams"
import * as onOffSwitches from "./modules/setting/onOffSwitches"
import * as styles from "./modules/setting/styles"
import * as formats from "./modules/setting/formats"
import * as animations from "./modules/setting/animations"

import firebase from "firebase/app"
import "firebase/database"

import config from "./config"

if (!firebase.apps.length) {
  firebase.initializeApp(config)
}

Vue.use(Vuex)

var database = firebase.database()

// 저장된 내용을 불러온 키. 불러오지 않은 위젯을 기본값으로 덮어쓰지 않게 한다.
var loadedKey = null

// 끊긴 동안 Firebase는 실패를 알리지 않고 계속 기다린다. 이 시간이 지나면 확인하지 못했다고 알린다.
const WAIT_LIMIT = 15000

function withTimeLimit(promise) {
  return Promise.race([
    promise,
    new Promise((resolve, reject) => {
      setTimeout(() => reject({ code: "TIME_LIMIT" }), WAIT_LIMIT)
    }),
  ])
}

const isKeyValid = key => /^([a-z0-9]+)$/.test(key)

// 2019년 초에 저장된 위젯은 시험이 examsData가 아니라 exams에 들어 있다.
function readExams(exams) {
  if (!exams || exams.examsData || !exams.exams) return exams || {}
  return { examsData: exams.exams }
}

function isReadable(saved) {
  return (
    saved.onOffSwitches != null &&
    saved.formats != null &&
    saved.animations != null &&
    saved.styles != null &&
    Object.keys(styles.state)
      .filter(target => target.slice(0, 2) !== "__")
      .every(target => saved.styles[target] != null) &&
    (saved.exams == null || readExams(saved.exams).examsData != null)
  )
}

// 크기 칸이 비었거나 잘못된 값이면 브라우저가 그 값을 무시하고 기본값으로 그린다.
const defaultStyles = JSON.parse(JSON.stringify(styles.state))

function getBox(state, target, top) {
  const style = state.styles[target]
  const px = attr => {
    const value = parseFloat(style[attr])
    const isUsable = value >= 0 || (value < 0 && /^(left|bottom)$/.test(attr))
    return isUsable ? value : parseFloat(defaultStyles[target][attr])
  }
  const border = side =>
    style["border-style"] === "none" ? 0 : px(`border-${side}-width`)

  const width = px("width") + border("left") + border("right")
  const height = px("height") + border("top") + border("bottom")

  return {
    height,
    left: px("left"),
    right: px("left") + width,
    top: top - px("bottom"),
    bottom: top - px("bottom") + height,
  }
}

export default new Vuex.Store({
  modules: {
    uniqueId,
    pageData,

    exams,
    onOffSwitches,
    styles,
    formats,
    animations,
  },

  state: {
    // 저장하거나 불러오는 중이면 "save" 또는 "load"
    working: null,
    // NoticeBox.vue가 보여 줄 안내의 이름
    notice: null,

    // 아래 셋은 만들기 화면에 보여 줄 때만 쓰고 저장하지 않는다.
    // 저장한 적 없는 새 위젯이라고 확인한 키 값
    newKey: null,
    // 저장했거나 불러온 위젯의 키 값
    savedKey: null,
    // 불러와 보니 저장된 위젯이 없던 키 값
    missingKey: null,
  },

  mutations: {
    UPDATE_WORKING(state, working) {
      state.working = working
    },
    UPDATE_NOTICE(state, notice) {
      state.notice = notice
    },
    UPDATE_KEYS(state, { newKey = null, savedKey = null, missingKey = null }) {
      state.newKey = newKey
      state.savedKey = savedKey
      state.missingKey = missingKey
    },
  },

  actions: {
    // 결과의 이름으로 끝난다. "saved"일 때만 저장이 끝난 것이다.
    saveWidgetData({ state, getters, commit }) {
      const key = state.uniqueId.uniqueId
      if (!isKeyValid(key)) return Promise.resolve("invalidKey")

      const ref = database.ref(`${key}/d_day_widget`)
      let isNew = false

      commit("UPDATE_WORKING", "save")

      return withTimeLimit(ref.once("value"))
        .then(snapshot => {
          const saved = snapshot.val()
          isNew = saved === null

          if (saved !== null && loadedKey !== key) {
            return isReadable(saved) ? "notLoaded" : "damaged"
          }

          // DB 규칙은 saveVersion이 없는 옛 화면의 저장을 거절한다.
          const writing = ref.set({ ...getters.getWidgetData, saveVersion: 2 })

          // 확인이 늦어진 저장도 이 화면의 것이므로, 다시 저장할 때 막히지 않게 한다.
          const previousKey = loadedKey
          loadedKey = key
          writing.catch(() => {
            if (loadedKey === key) loadedKey = previousKey
          })

          return withTimeLimit(writing).then(() => "saved")
        })
        .catch(error => {
          console.log(`store/saveWidgetData [ERROR]
          ${error.code} ${error}`)

          if (error.code === "TIME_LIMIT") return "offlineSave"
          // 새 위젯은 자동으로 만든 20자 키 값으로만 저장된다.
          return isNew && key.length !== 20 ? "noWidget" : "saveFailed"
        })
        .then(result => {
          commit("UPDATE_WORKING", null)
          return result
        })
    },
    // 결과의 이름으로 끝난다. "loaded"가 아니면 화면의 내용은 바뀌지 않는다.
    // 방송 화면(isBroadcast)은 연결될 때까지 기다린다. 손상된 위젯도 시험을 읽을 수 있으면
    // 예전처럼 읽히는 데까지 넣어 보여 준다.
    loadWidgetData({ state, dispatch, commit }, { isBroadcast } = {}) {
      const key = state.uniqueId.uniqueId
      if (!isKeyValid(key)) return Promise.resolve("invalidKey")

      const reading = database.ref(`${key}/d_day_widget`).once("value")

      commit("UPDATE_WORKING", "load")

      return (isBroadcast ? reading : withTimeLimit(reading))
        .then(snapshot => {
          const newData = snapshot.val()

          if (newData === null) return "noWidget"

          const exams = readExams(newData.exams)
          const isWhole = isReadable(newData)
          // 손상된 위젯은 방송 화면에 보였더라도 그 위에 저장하지 못하게 한다.
          if (!isWhole && loadedKey === key) loadedKey = null
          if (!isWhole && !(isBroadcast && exams.examsData)) return "damaged"

          try {
            dispatch("exams/resetExams", exams)
            dispatch("onOffSwitches/resetOnOffSwitches", newData.onOffSwitches)
            dispatch("styles/resetStyles", newData.styles)
            dispatch("formats/resetFormats", newData.formats)
            dispatch("animations/resetAnimations", newData.animations)
          } catch (error) {
            if (isWhole) throw error
          }
          if (isWhole) loadedKey = key

          return "loaded"
        })
        .catch(error => {
          console.log(`store/loadWidgetData [ERROR]
          ${error.code} ${error}`)

          return error.code === "TIME_LIMIT" ? "offlineLoad" : "refused"
        })
        .then(result => {
          commit("UPDATE_WORKING", null)
          return result
        })
    },
  },
  getters: {
    getWidgetData(state) {
      let result = {}

      for (let mod in state) {
        if (
          [
            "exams",
            "onOffSwitches",
            "styles",
            "formats",
            "animations",
          ].includes(mod)
        ) {
          for (let target in state[mod]) {
            if (target.slice(0, 2) !== "__") {
              let temp = {}
              temp[target] = state[mod][target]

              result[mod] = { ...result[mod], ...temp }
            }
          }
        }
      }

      return result
    },

    // 켜 둔 상자를 모두 담는 크기와, 왼쪽이나 위로 나가 잘리는 상자
    getWidgetSize: state => {
      const { useDDWDDayPart, useDDWTimerPart } = state.onOffSwitches
      const boxes = []

      if (useDDWDDayPart) {
        boxes.push({ name: "D-day", ...getBox(state, "styleDDWDDayPart", 0) })
      }
      if (useDDWTimerPart) {
        const top = useDDWDDayPart ? boxes[0].height : 0
        boxes.push({
          name: "타이머",
          ...getBox(state, "styleDDWTimerPart", top),
        })
      }

      return {
        width: Math.ceil(Math.max(0, ...boxes.map(box => box.right))),
        height: Math.ceil(Math.max(0, ...boxes.map(box => box.bottom))),
        cuts: [
          ...boxes
            .filter(box => box.left < 0)
            .map(({ name }) => ({ name, side: "왼쪽", field: "수평 위치" })),
          ...boxes
            .filter(box => box.top < 0)
            .map(({ name }) => ({ name, side: "위쪽", field: "수직 위치" })),
        ],
      }
    },
  },
})

// return {
//   exams: state.exams.exams,
//   onOffSwitches: {
//     useDDWDDayPart: state.onOffSwitches.useDDWDDayPart,
//     useDDWDDayPartTitle: state.onOffSwitches.useDDWDDayPartTitle,
//     useDDWDDayPartDDay: state.onOffSwitches.useDDWDDayPartDDay,
//     useDDWDDayPartDate: state.onOffSwitches.useDDWDDayPartDate,
//     useDDWTimerPart: state.onOffSwitches.useDDWTimerPart,
//     useDDWTimerPartNumber: state.onOffSwitches.useDDWTimerPartNumber,
//     useDDWTimerPartNumberString:
//       state.onOffSwitches.useDDWTimerPartNumberString,
//   },
//   styles: {
//     styleDDWDDayPart: state.styles.styleDDWDDayPart,
//     styleDDWDDayPartTitle: state.styles.styleDDWDDayPartTitle,
//     styleDDWDDayPartDDay: state.styles.styleDDWDDayPartDDay,
//     styleDDWDDayPartDate: state.styles.styleDDWDDayPartDate,
//     styleDDWTimerPart: state.styles.styleDDWTimerPart,
//     styleDDWTimerPartNumber: state.styles.styleDDWTimerPartNumber,
//     styleDDWTimerPartNumberString:
//       state.styles.styleDDWTimerPartNumberString,
//   },
//   formats: {
//     formatDDay: state.formats.formatDDay,
//     formatDate: state.formats.formatDate,
//     formatTimerString: state.formats.formatTimerString,
//   },
//   animations: {
//     animationType: state.animations.animationType,
//     animationDuration: state.animations.animationDuration,
//     animationInterval: state.animations.animationInterval,
//   },
// }
