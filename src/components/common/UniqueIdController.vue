<template>
  <div class="unique-id-controller">
    <div
      class="temp-before-modalization
    "
      v-if="this.getCurrentPage.split('-')[0] === 'Intro'"
    >
      <label for="unique-id-input">키 값</label>
      <br />
      <input
        id="unique-id-input"
        class="unique-id-input"
        type="text"
        :value="uniqueId"
        :disabled="working !== null"
        @change="updateUniqueId"
      />
      <br />
      <button
        class="create-unique-id-btn"
        :disabled="working !== null"
        @click="createUniqueId"
      >
        클릭 시 새로운 위젯 생성<br />
      </button>
    </div>

    <!-- //@T Change to MODAL! -->
    <button
      class="load-btn"
      :disabled="working !== null"
      @click="reloadWithLoading()"
    >
      {{ working === "load" ? "불러오는 중" : "불러오기" }}
    </button>

    <button
      class="save-btn"
      :disabled="working !== null"
      @click="saveAndCopyUrl()"
    >
      {{ working === "save" ? "저장 중" : "저장" }}
    </button>

    <NoticeBox @copy="copyAgain()"></NoticeBox>
  </div>
</template>

<script>
import "@/assets/css/d_day_widget/UniqueIdController.css"

import NoticeBox from "@/components/common/NoticeBox.vue"

import { mapState, mapGetters, mapActions, mapMutations } from "vuex"

export default {
  name: "UniqueIdController",
  components: {
    NoticeBox,
  },
  methods: {
    ...mapActions(["saveWidgetData", "loadWidgetData"]),
    ...mapMutations(["UPDATE_NOTICE"]),

    reloadWithLoading() {
      this.UPDATE_NOTICE(null)

      this.loadWidgetData().then(result => {
        if (result === "loaded") {
          // 다시 열린 화면이 기억된 키 값으로 저절로 불러온다.
          localStorage.removeItem("newUniqueId")
          location.reload()
        } else {
          this.UPDATE_NOTICE({ name: result, action: "load" })
        }
      })
    },
    createUniqueId() {
      localStorage.removeItem("uniqueId")
      this.$store.dispatch("uniqueId/createUniqueId")
    },
    updateUniqueId(event) {
      this.$store.dispatch("uniqueId/updateUniqueId", event.target.value)
    },

    saveAndCopyUrl() {
      this.UPDATE_NOTICE(null)

      this.saveWidgetData().then(result => {
        const notice = { name: result, action: "save" }

        if (result === "saved") {
          localStorage.removeItem("newUniqueId")
          notice.key = this.uniqueId
          notice.isCopied = this.copyText()
        }
        this.UPDATE_NOTICE(notice)
      })
    },
    copyAgain() {
      this.UPDATE_NOTICE({
        ...this.$store.state.notice,
        isCopied: this.copyText(),
      })
    },
    // 복사됐는지를 돌려준다. 저장을 기다린 뒤의 복사는 브라우저가 막을 수 있다.
    copyText() {
      var copyText = document.querySelector("#copy_url")
      copyText.select()
      return document.execCommand("copy")
    },
  },
  computed: {
    ...mapState(["working"]),
    ...mapState("uniqueId", ["uniqueId"]),
    ...mapGetters("pageData", ["getCurrentPage"]),
  },
  created() {
    this.$store.dispatch("uniqueId/createUniqueId")
  },
}
</script>
