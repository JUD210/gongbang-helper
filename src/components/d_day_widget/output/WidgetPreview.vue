<template>
  <div class="b-show">
    <div ref="stage" class="b-stage" :class="{ 'is-folded': isFolded }">
      <div class="b-stage__fit" :style="fitStyle">
        <div ref="frame" class="b-stage__frame" :style="frameStyle">
          <DDayWidget></DDayWidget>
        </div>
      </div>
      <button
        v-if="useDDWDDayPart || useDDWTimerPart"
        class="b-btn b-stage__fold"
        @click="isFolded = !isFolded"
      >
        {{ isFolded ? "보이기" : "숨기기" }}
      </button>
    </div>

    <div class="b-size">
      <template v-if="useDDWDDayPart || useDDWTimerPart">
        <span>넣을 크기 (px)</span>
        <b>가로 {{ getWidgetSize.width }}, 세로 {{ getWidgetSize.height }}</b>
      </template>
      <p v-else class="b-cut">
        <b>방송에 아무것도 나오지 않습니다</b><br />
        ON / OFF에서 D-day나 타이머를 켜세요.
      </p>
      <span v-if="percent !== 100" ref="scaleNote" class="b-size__scale">
        미리보기는 {{ percent }}%로 {{ percent > 100 ? "키워" : "줄여" }} 보여
        줍니다.
      </span>

      <button
        v-if="isShort && noteTitle"
        class="b-cut b-cut--fold"
        @click="isNoteOpen = !isNoteOpen"
      >
        <b>{{ noteTitle }}</b> {{ isNoteOpen ? "접기 ▲" : "고치기 ▼" }}
      </button>

      <div v-if="overflow && isNoteShown" class="b-cut">
        <b>글자가 상자를 넘습니다</b>
        <p>넘는 시험: {{ overflow.where }}</p>
        <button v-if="overflow.fitSize" class="b-btn" @click="fitTitle">
          제목 글자 크기를 {{ overflow.fitSize }}px로 맞추기
        </button>
        <p v-else>
          제목 글자만 줄여서는 들어가지 않습니다. 스타일의
          <span class="b-nowrap">"D-day 배경"</span>에서 "가로 길이"나 "세로
          길이"를 늘리세요.
        </p>
      </div>

      <p v-if="overflow && cuts.length && isNoteShown" class="b-cut">
        <b>위젯이 잘립니다</b>:
        {{
          cuts.map(cut => `"${cut.name} 배경"의 "${cut.field}"`).join(", ")
        }}를 고치세요.
      </p>

      <div v-if="!overflow && cuts.length && isNoteShown" class="b-cut">
        <b>위젯이 잘립니다</b>
        <p v-for="cut in cuts" :key="cut.name + cut.side">
          {{ cut.name }} {{ cut.side }}이 화면 밖에 있습니다. 스타일의
          <span class="b-nowrap">"{{ cut.name }} 배경"</span>에서 "{{
            cut.field
          }}"를 고치세요.
        </p>
      </div>
    </div>

    <!-- 시험마다 상자를 하나씩 그려 글자 크기를 재는 곳. 보이지 않고, 미리보기의 배율도 섞이지 않는다. -->
    <div
      ref="measure"
      class="b-stage__frame b-measure"
      :style="{ width: `${getWidgetSize.width}px` }"
    ></div>
  </div>
</template>

<script>
import DDayWidget from "@/components/d_day_widget/output/DDayWidget.vue"

import { mapState, mapGetters } from "vuex"

const MAX_SCALE = 2
// 이보다 작으면 읽기 어려우므로 제목을 더 줄이라고 권하지 않는다.
const MIN_TITLE_SIZE = 10

// 줄의 위아래에는 글자 없는 여백이 있어, slack이 1이면 그만큼 넘친 것은 봐준다.
function isOver(box, slack) {
  const lines = Array.from(box.children)
  if (!lines.length) return false

  const blank = line => parseFloat(getComputedStyle(line).fontSize) * 0.1
  const height = lines.reduce(
    (sum, line) => sum + line.getBoundingClientRect().height,
    0,
  )
  const allowed =
    1 + 2 * slack * Math.min(blank(lines[0]), blank(lines[lines.length - 1]))

  return (
    height > box.clientHeight + allowed ||
    lines.some(line => line.offsetWidth > box.clientWidth + 1)
  )
}

// 날짜 형식의 괄호 안에 있는 y, m, d를 그 시험의 날짜로 바꾼다.
function formatExamDate(examDate, format) {
  const [y, m, d] = examDate.split("-")
  const parts = { yyyy: y, yy: y.slice(2), mm: m, m: +m, dd: d, d: +d }

  return format
    .slice(format.indexOf("(") + 1, format.indexOf(")"))
    .replace(/yyyy|yy|mm?|dd?/g, part => parts[part])
}

export default {
  name: "WidgetPreview",

  components: {
    DDayWidget,
  },

  data() {
    return {
      isFolded: false,
      scale: 1,
      // 글자가 상자를 넘으면 { where: 넘는 시험, fitSize: 들어가는 제목 글자 크기 또는 null }
      overflow: null,
      // 작은 휴대전화에서는 안내가 고칠 칸을 가리지 않게 한 줄로 접어 둔다.
      isShort: false,
      isNoteOpen: false,
    }
  },

  watch: {
    // 안내가 사라지면 다음 안내는 다시 한 줄로 시작한다.
    noteTitle(title) {
      if (!title) this.isNoteOpen = false
      // 휴대전화에서 안내가 나와 밀려난, 적고 있던 칸을 다시 보이게 한다.
      else if (window.innerWidth <= 760) {
        this.$nextTick(() => {
          const field = document.querySelector(".b-form input:focus")
          if (field) field.scrollIntoView({ block: "nearest" })
        })
      }
    },
  },

  computed: {
    ...mapState("exams", ["examsData"]),
    ...mapState("onOffSwitches", ["useDDWDDayPart", "useDDWTimerPart"]),
    ...mapState("formats", ["formatDDay", "formatDate"]),
    ...mapGetters(["getWidgetData", "getWidgetSize"]),

    cuts() {
      return this.getWidgetSize.cuts
    },
    noteTitle() {
      return [
        this.overflow && "글자가 넘칩니다",
        this.cuts.length && "위젯이 잘립니다",
      ]
        .filter(Boolean)
        .join(", ")
    },
    isNoteShown() {
      return !this.isShort || this.isNoteOpen
    },
    percent() {
      return Math.round(this.scale * 100)
    },
    fitStyle() {
      return {
        width: `${this.getWidgetSize.width * this.scale}px`,
        height: `${this.getWidgetSize.height * this.scale}px`,
      }
    },
    frameStyle() {
      return {
        width: `${this.getWidgetSize.width}px`,
        height: `${this.getWidgetSize.height}px`,
        transform: this.scale === 1 ? "none" : `scale(${this.scale})`,
      }
    },
  },

  methods: {
    update(isFontEvent) {
      this.$nextTick(() => {
        this.measure()
        // 안내가 나오거나 사라진 뒤의 높이로 잰다.
        this.$nextTick(() => {
          this.resize()
          // 글꼴이 늦게 받아진 때에는 이미 다른 곳을 보고 있을 수 있어 옮기지 않는다.
          if (!isFontEvent) this.$nextTick(this.uncoverInput)
        })
      })
    },

    updateForFont() {
      this.update(true)
    },

    // 좁은 화면에서는 위에 붙은 이 판이 안내만큼 길어지므로, 고치던 칸이 가려지면 끌어내린다.
    uncoverInput() {
      const input = document.activeElement
      if (window.innerWidth > 760 || !input.closest(".b-form")) return

      const covered =
        this.$el.getBoundingClientRect().bottom +
        8 -
        input.getBoundingClientRect().top
      if (covered > 0) window.scrollBy(0, -covered)
    },

    // 넓은 화면에서는 판의 폭까지 키우되, 저장 버튼이 화면 밖으로 밀리지 않는 높이로 멈춘다.
    resize() {
      this.isShort = window.innerWidth <= 760 && window.innerHeight < 750

      const { width, height } = this.getWidgetSize
      const { stage } = this.$refs
      if (!width || !height || !stage) return (this.scale = 1)

      const { overflow, cuts } = this
      const hasBothNotes = Boolean(overflow && cuts.length)

      if (window.innerWidth <= 760) {
        this.scale = Math.min(
          1,
          (stage.clientWidth - 106) / width,
          (this.isShort ? 120 : 200) / height,
        )
        return
      }
      const side = this.$el.parentNode
      const top =
        side.parentNode.getBoundingClientRect().top + window.pageYOffset
      // 배율을 알리는 줄은 100%가 아닐 때만 나오므로 따로 센다.
      const note = this.$refs.scaleNote ? this.$refs.scaleNote.offsetHeight : 0
      const others = side.offsetHeight - stage.offsetHeight - note
      const room = window.innerHeight - top - others - 40
      const fit = space =>
        Math.min(MAX_SCALE, (stage.clientWidth - 40) / width, space / height)

      if (fit(room - 26) > 1) {
        this.scale = fit(room - 26)
      } else if (fit(room) >= 1) {
        this.scale = 1
      } else {
        // 자리가 모자라도 알아볼 만큼은 남긴다.
        const least = Math.min(height, hasBothNotes ? 100 : 150)
        this.scale = fit(Math.max(least, room - 26))
      }
    },

    measure() {
      const { frame, measure } = this.$refs
      const shown = frame && frame.querySelector(".dDayPart")

      if (!shown) return (this.overflow = null)

      measure.textContent = ""
      const boxes = this.examsData.map(exam => {
        const box = shown.cloneNode(true)
        const title = box.querySelector(".title span")
        const dday = box.querySelector(".dday span")
        const date = box.querySelector(".date span")
        const days = Math.ceil(
          (new Date(exam.examDate) - Date.now()) / 86400000 - 9 / 24,
        )

        if (title) title.textContent = exam.examTitle || "Sample"
        if (dday) {
          const count = String(Math.abs(days))
          dday.textContent = dday.textContent.replace(
            /[-+]\d+/,
            (days > 0 ? "-" : "+") +
              (/%dd/.test(this.formatDDay) ? count.padStart(2, "0") : count),
          )
        }
        if (date) {
          date.textContent = formatExamDate(exam.examDate, this.formatDate)
        }
        return measure.appendChild(box)
      })
      const over = boxes.map(box => isOver(box, 1))

      if (over.includes(true)) {
        const title = this.examsData[over.indexOf(true)].examTitle || "Sample"
        const name = title.length > 20 ? `${title.slice(0, 20)}...` : title
        const count = over.filter(Boolean).length

        this.overflow = {
          where: `"${name}"${count > 1 ? ` 등 ${count}개` : ""}`,
          fitSize: this.findTitleSize(boxes),
        }
      } else {
        this.overflow = null
      }
      measure.textContent = ""
    },

    findTitleSize(boxes) {
      const titles = boxes.map(box => box.querySelector(".title"))
      if (!titles[0]) return null

      const now = Math.ceil(parseFloat(getComputedStyle(titles[0]).fontSize))

      // 방송 프로그램의 글꼴이 조금 넓어도 줄이 바뀌지 않게, 먼저 폭에 여유를 두고 찾는다.
      const width = boxes[0].clientWidth

      for (let slack of [0, 1]) {
        boxes.forEach(
          box => (box.style.width = `${slack ? width : width * 0.95}px`),
        )
        for (let size = now - 1; size >= MIN_TITLE_SIZE; size--) {
          titles.forEach(title => (title.style.fontSize = `${size}px`))
          if (!boxes.some(box => isOver(box, slack))) return size
        }
      }
      return null
    },

    fitTitle() {
      this.$store.dispatch("styles/updateStyle", {
        target: "styleDDWDDayPartTitle",
        attr: "font-size",
        value: `${this.overflow.fitSize}px`,
      })
    },
  },

  mounted() {
    this.$watch("getWidgetData", () => this.update(), { deep: true })
    window.addEventListener("resize", this.resize)
    // 글꼴이 늦게 받아지면 글자 크기가 달라진다.
    if (document.fonts) {
      document.fonts.addEventListener("loadingdone", this.updateForFont)
    }
    this.update()
  },

  beforeDestroy() {
    window.removeEventListener("resize", this.resize)
    if (document.fonts) {
      document.fonts.removeEventListener("loadingdone", this.updateForFont)
    }
  },
}
</script>
