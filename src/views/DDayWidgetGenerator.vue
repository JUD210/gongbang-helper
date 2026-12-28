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
        <a
          class="b-link"
          href="https://www.youtube.com/watch?v=zoktT8kOy_A"
          target="_blank"
          rel="noopener"
          >[📺] 처음이신가요? 영상으로 사용법 보기 (약 6분)</a
        >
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
        <div class="b-save">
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

    <Introduction></Introduction>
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

import { mapState, mapActions, mapGetters } from "vuex"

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

  computed: {
    ...mapState(["working"]),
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
  },

  mounted() {
    const key = this.uniqueId

    this.loadWidgetData().then(result => {
      if (result === "loaded") {
        localStorage.removeItem("newUniqueId")
        return
      }
      // 저장한 적 없는 사람에게는 알리지 않는다. 자동으로 만든 키 값은 20자다.
      if (localStorage["newUniqueId"] === key) {
        if (result === "noWidget" && this.uniqueId === key) {
          this.startWithNanumGothic()
        }
        return
      }
      if (result === "noWidget" && key.length === 20) return

      this.$store.commit("UPDATE_NOTICE", { name: result, action: "autoLoad" })
    })
  },
}
</script>
