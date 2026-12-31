<template>
  <div class="builder">
    <NavBar></NavBar>

    <section class="b-wrap b-lead">
      <div class="b-lead__text">
        <p>
          각종 시험의 <b>D-day</b>를 간편하게 편집하여,
          <span class="b-nowrap"><b>캠</b> 또는 <b>방송 프로그램</b></span
          >의 <b>화면</b>에 띄우는 위젯입니다.
        </p>
      </div>

      <UniqueIdController ref="controller"></UniqueIdController>
    </section>

    <main class="b-wrap b-work">
      <section ref="edit" class="b-edit">
        <Breadcrumbs></Breadcrumbs>
        <div class="b-form">
          <ExamsSetting></ExamsSetting>
          <StylesSetting></StylesSetting>
          <FormatsSetting></FormatsSetting>
          <AnimationsSetting></AnimationsSetting>
        </div>
        <BasePageBtns></BasePageBtns>
      </section>

      <aside class="b-side">
        <WidgetPreview ref="preview"></WidgetPreview>
        <OnOffSetting></OnOffSetting>
        <div class="b-save" :class="{ 'is-away': savedKey && isAtPrograms }">
          <button
            class="b-btn b-btn--main"
            :disabled="working !== null"
            @click="$refs.controller.saveAndCopyUrl()"
          >
            {{ working === "save" ? "저장 중" : "저장하고 주소 복사" }}
          </button>
        </div>
      </aside>
    </main>

    <Introduction @save="$refs.controller.saveAndCopyUrl()"></Introduction>
  </div>
</template>

<script>
import "@/assets/css/d_day_widget/DDayWidgetGenerator.css"

import NavBar from "@/components/common/NavBar.vue"
import Breadcrumbs from "@/components/common/Breadcrumbs.vue"

import UniqueIdController from "@/components/common/UniqueIdController.vue"

import Introduction from "@/components/d_day_widget/intro/Introduction.vue"

import ExamsSetting from "@/components/d_day_widget/setting/ExamsSetting.vue"
import StylesSetting from "@/components/d_day_widget/setting/StylesSetting.vue"
import FormatsSetting from "@/components/d_day_widget/setting/FormatsSetting.vue"
import AnimationsSetting from "@/components/d_day_widget/setting/AnimationsSetting.vue"
import OnOffSetting from "@/components/d_day_widget/setting/OnOffSetting.vue"

import WidgetPreview from "@/components/d_day_widget/output/WidgetPreview.vue"

import { state as exams } from "@/store/modules/setting/exams"

import { mapState, mapActions, mapGetters } from "vuex"

const SECOND_EXAM = exams.examsData[1]
const SECOND_EXAM_DATE = SECOND_EXAM && SECOND_EXAM.examDate

export default {
  name: "app",

  components: {
    NavBar,
    Breadcrumbs,

    UniqueIdController,

    Introduction,

    ExamsSetting,
    StylesSetting,
    FormatsSetting,
    AnimationsSetting,
    OnOffSetting,

    WidgetPreview,
  },

  data() {
    return {
      // 고치는 칸은 화면에서 벗어나고 "방송 프로그램에 넣기"를 보고 있는지
      isAtPrograms: false,
    }
  },

  computed: {
    ...mapState(["working", "savedKey"]),
    ...mapState("uniqueId", ["uniqueId"]),
    ...mapState("pageData", ["currentMainPage"]),
    ...mapGetters("pageData", ["getCurrentPage"]),
  },

  watch: {
    // 단계를 바꾸면 입력칸의 처음이 보이게 한다. 좁은 화면에서는 위에 붙은 미리보기 바로 아래로 온다.
    getCurrentPage(page, before) {
      const isNarrow = window.innerWidth <= 760
      const isNewTab = page.split("-")[0] !== before.split("-")[0]

      this.$nextTick(() => {
        const top =
          this.$refs.edit.getBoundingClientRect().top +
          window.pageYOffset -
          (isNarrow ? this.$refs.preview.$el.offsetHeight + 8 : 16)

        if ((isNarrow && isNewTab) || window.pageYOffset > top) {
          window.scrollTo(0, top)
        }
        this.checkPrograms()
      })
    },
  },

  methods: {
    ...mapActions(["loadWidgetData"]),

    // styles.js의 시작 글꼴은 파일을 받을 수 없다. 그 값을 바꾸면 글꼴 값이 빠진 옛 위젯의
    // 모양이 달라지므로, 저장한 적 없는 새 위젯에만 받을 수 있는 글꼴을 넣는다.
    startWithNanumGothic() {
      const { styles } = this.$store.state

      Object.keys(styles).forEach(target => {
        if (styles[target]["font-family"] === "Jeju Gothic") {
          this.$store.dispatch("styles/updateStyle", {
            target,
            attr: "font-family",
            value: "Nanum Gothic",
          })
        }
      })
    },

    // exams.js의 시작값은 빈 시험 두 칸이다. 그대로 저장하면 방송에 "Sample"이 번갈아 나오므로,
    // 저장한 적 없는 새 위젯에서만 손대지 않은 둘째 칸을 뺀다.
    startWithOneExam() {
      const { examsData } = this.$store.state.exams

      if (
        examsData.length === 2 &&
        examsData[1] === SECOND_EXAM &&
        SECOND_EXAM.examTitle === null &&
        SECOND_EXAM.examDate === SECOND_EXAM_DATE
      ) {
        this.$store.dispatch("exams/removeExam", 1)
      }
    },

    checkPrograms() {
      const { top, bottom } = document
        .getElementById("programs")
        .getBoundingClientRect()

      // 좁은 화면에서 위에 붙은 미리보기에 가려진 칸은 보이지 않는 것이다.
      const cover = this.$refs.preview.$el.getBoundingClientRect().bottom
      const isEditing = [...this.$el.querySelectorAll(".b-form, .b-onoff")]
        .map(fields => fields.getBoundingClientRect())
        .some(
          fields =>
            fields.bottom > Math.max(0, cover) &&
            fields.top < window.innerHeight,
        )

      this.isAtPrograms =
        !isEditing && top < window.innerHeight - 160 && bottom > 160
    },
  },

  mounted() {
    const key = this.uniqueId

    window.addEventListener("scroll", this.checkPrograms)
    window.addEventListener("resize", this.checkPrograms)
    // 접고 펼치거나 안내가 나오면 스크롤하지 않아도 칸의 자리가 달라진다.
    if (window.ResizeObserver) {
      this.sizes = new window.ResizeObserver(this.checkPrograms)
      this.$el
        .querySelectorAll(".b-lead, .b-show, .b-form, .b-onoff")
        .forEach(part => this.sizes.observe(part))
    }

    // 방송 화면을 보고 뒤로 돌아온 것이면 앞의 확인이 남아 있다.
    this.$store.commit("UPDATE_KEYS", {})

    this.loadWidgetData().then(result => {
      if (result === "loaded") {
        localStorage.removeItem("newUniqueId")
        this.$store.commit("UPDATE_KEYS", { savedKey: key })
        return
      }
      // 저장한 적 없는 사람에게는 알리지 않는다. 자동으로 만든 키 값은 20자다.
      if (localStorage["newUniqueId"] === key) {
        if (result === "noWidget" && this.uniqueId === key) {
          this.startWithNanumGothic()
          this.startWithOneExam()
          this.$store.commit("UPDATE_KEYS", { newKey: key })
        }
        return
      }
      if (result === "noWidget" && key.length === 20) {
        this.$store.commit("UPDATE_KEYS", { missingKey: key })
        return
      }

      this.$store.commit("UPDATE_NOTICE", {
        name: key ? result : "emptyKey",
        action: "autoLoad",
      })
    })
  },

  beforeDestroy() {
    window.removeEventListener("scroll", this.checkPrograms)
    window.removeEventListener("resize", this.checkPrograms)
    if (this.sizes) this.sizes.disconnect()
  },
}
</script>
