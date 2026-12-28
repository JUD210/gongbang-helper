<template>
  <div class="b-steps">
    <button class="b-btn" :disabled="!isPrevPageExist" @click="gotoPrevPage">
      ◀ 이전
    </button>
    <button class="b-btn" :disabled="!isNextPageExist" @click="gotoNextPage">
      다음 ▶
    </button>
  </div>
</template>

<script>
import { mapState, mapGetters } from "vuex"

export default {
  name: "BasePageBtns",
  methods: {
    gotoPrevPage() {
      this.$store.dispatch("pageData/updateCurrentPage", "prev")
    },
    gotoNextPage() {
      this.$store.dispatch("pageData/updateCurrentPage", "next")
    },
  },
  computed: {
    ...mapState("pageData", ["pageList"]),
    ...mapGetters("pageData", ["getCurrentPage"]),

    isPrevPageExist() {
      return this.getCurrentPage !== this.pageList[0][0]
    },
    isNextPageExist() {
      const lastPages = this.pageList[this.pageList.length - 1]
      return this.getCurrentPage !== lastPages[lastPages.length - 1]
    },
  },
}
</script>
