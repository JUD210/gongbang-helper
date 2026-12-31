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
        @click="UPDATE_NOTICE({ name: 'new' })"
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
        :value="shownKey"
        :placeholder="isChecking ? '확인하는 중' : ''"
        :disabled="working !== null"
        @change="updateUniqueId"
      />
      <CopyButton
        label="키 값 복사"
        :text="shownKey"
        :disabled="!shownKey"
      ></CopyButton>
      <button
        class="b-btn"
        :disabled="working !== null"
        @click="reloadWithLoading()"
      >
        {{ working === "load" ? "불러오는 중" : "불러오기" }}
      </button>
    </div>

    <p v-if="missingKey && missingKey === uniqueId" class="b-key__missing">
      이 키 값으로 저장된 위젯이 없습니다.
      <!-- 휴대전화에서는 키 값 칸이 접혀 있어 함께 보여 준다. -->
      <span class="b-phone-only">{{ missingKey }}</span>
    </p>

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
import getWidgetUrl from "@/components/common/getWidgetUrl"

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
      // 처음 온 사람의 새 키 값이 저장된 적 없는지 알아보는 동안
      isChecking: false,
    }
  },
  methods: {
    ...mapActions(["saveWidgetData", "loadWidgetData"]),
    ...mapMutations(["UPDATE_NOTICE", "UPDATE_KEYS"]),

    reloadWithLoading() {
      if (!this.shownKey) {
        return this.UPDATE_NOTICE({ name: "emptyKey", action: "load" })
      }
      this.UPDATE_NOTICE(null)

      this.loadWidgetData().then(result => {
        if (result === "loaded") {
          // 다시 열린 화면이 기억된 키 값으로 저절로 불러온다.
          localStorage.removeItem("newUniqueId")
          location.reload()
        } else {
          if (result === "noWidget") {
            const { newKey, savedKey, uniqueId: missingKey } = this
            this.UPDATE_KEYS({ newKey, savedKey, missingKey })
          }
          this.UPDATE_NOTICE({ name: result, action: "load" })
        }
      })
    },
    createUniqueId() {
      localStorage.removeItem("uniqueId")
      this.$store.dispatch("uniqueId/createUniqueId")
    },
    // 다른 탭에서 이 새 위젯을 저장했으면 이제 새 키 값이 아니다.
    checkOtherTab({ key, newValue }) {
      if (key === "newUniqueId" && this.newKey && newValue !== this.newKey) {
        this.UPDATE_KEYS({})
      }
    },
    updateUniqueId(event) {
      // 새 위젯의 빈 칸에 넣었던 키 값을 지우면 새 위젯의 키 값으로 돌아간다.
      this.$store.dispatch(
        "uniqueId/updateUniqueId",
        event.target.value || this.newKey || "",
      )
    },

    // 저장 버튼은 미리보기 옆(DDayWidgetGenerator.vue)에 있다.
    saveAndCopyUrl() {
      if (!this.uniqueId) {
        return this.UPDATE_NOTICE({ name: "emptyKey", action: "save" })
      }
      this.UPDATE_NOTICE(null)

      this.saveWidgetData().then(result => {
        const notice = { name: result, action: "save" }

        if (result === "saved") {
          localStorage.removeItem("newUniqueId")
          this.UPDATE_KEYS({ savedKey: this.uniqueId })
          notice.key = this.uniqueId
          notice.url = getWidgetUrl(this.uniqueId)
          notice.isCopied = copyText(notice.url)
        }
        // 이미 저장된 키 값이거나 저장됐는지 모르면, 새 위젯이라고 단정하지 않고 키 값을 보여 준다.
        else if (
          ["offlineSave", "notLoaded", "damaged"].includes(result) &&
          [this.newKey, this.missingKey].includes(this.uniqueId)
        ) {
          // 넣었던 없는 키 값의 일이면, 칸을 비워 새 위젯으로 돌아갈 수 있게 새 키 값은 남긴다.
          const { savedKey, newKey, uniqueId } = this
          this.UPDATE_KEYS({
            savedKey,
            newKey: newKey === uniqueId ? null : newKey,
          })
        }
        this.UPDATE_NOTICE(notice)
      })
    },
  },
  computed: {
    ...mapState(["working", "newKey", "savedKey", "missingKey"]),
    ...mapState("uniqueId", ["uniqueId"]),

    // 칸에 보이는 키 값. 저장할 때 쓰는 것은 언제나 uniqueId다.
    shownKey() {
      return this.isChecking || this.uniqueId === this.newKey
        ? ""
        : this.uniqueId
    },
  },
  watch: {
    working(working) {
      if (working === null) this.isChecking = false
    },
  },
  created() {
    this.$store.dispatch("uniqueId/createUniqueId")
    this.isChecking = localStorage["newUniqueId"] === this.uniqueId
    window.addEventListener("storage", this.checkOtherTab)
  },
  beforeDestroy() {
    window.removeEventListener("storage", this.checkOtherTab)
  },
}
</script>
