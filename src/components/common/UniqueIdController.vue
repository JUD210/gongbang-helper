<template>
  <div class="b-key" :class="{ 'is-open': isOpen }">
    <button class="b-btn b-key__fold" @click="isOpen = !isOpen">
      저장한 위젯 고치기 {{ isOpen ? "▲" : "▼" }}
    </button>

    <div class="b-key__head">
      <b>저장한 위젯 고치기</b>
      <button
        class="b-text-btn"
        :disabled="working !== null"
        @click="UPDATE_NOTICE({ name: 'new', key: uniqueId })"
      >
        새로운 위젯 생성
      </button>
    </div>

    <div class="b-key__row">
      <label for="unique-id-input">키 값</label>
      <input
        id="unique-id-input"
        type="text"
        autocapitalize="none"
        autocomplete="off"
        spellcheck="false"
        :value="uniqueId"
        :disabled="working !== null"
        @change="updateUniqueId"
      />
      <CopyButton label="키 값 복사" :text="uniqueId"></CopyButton>
      <button
        class="b-btn"
        :disabled="working !== null"
        @click="reloadWithLoading()"
      >
        {{ working === "load" ? "불러오는 중" : "불러오기" }}
      </button>
    </div>

    <NoticeBox
      @create="createUniqueId()"
      @load="reloadWithLoading()"
      @save="saveAndCopyUrl()"
    ></NoticeBox>
  </div>
</template>

<script>
import CopyButton from "@/components/common/CopyButton.vue"
import NoticeBox from "@/components/common/NoticeBox.vue"
import copyText from "@/components/common/copyText"

import { mapState, mapActions, mapMutations } from "vuex"

export default {
  name: "UniqueIdController",
  components: {
    CopyButton,
    NoticeBox,
  },
  data() {
    return {
      // 휴대전화에서만 접혀 있다.
      isOpen: false,
    }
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

    // 저장 버튼은 미리보기 옆(DDayWidgetGenerator.vue)에 있다.
    saveAndCopyUrl() {
      this.UPDATE_NOTICE(null)

      this.saveWidgetData().then(result => {
        const notice = { name: result, action: "save" }

        if (result === "saved") {
          localStorage.removeItem("newUniqueId")
          notice.key = this.uniqueId
          notice.url = `https://jud210.github.io/gongbang-helper/#/ddw/${
            this.uniqueId
          }`
          notice.isCopied = copyText(notice.url)
        }
        this.UPDATE_NOTICE(notice)
      })
    },
  },
  computed: {
    ...mapState(["working"]),
    ...mapState("uniqueId", ["uniqueId"]),
  },
  created() {
    this.$store.dispatch("uniqueId/createUniqueId")
  },
}
</script>
