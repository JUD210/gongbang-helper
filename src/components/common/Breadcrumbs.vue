<template>
  <div class="b-tabs">
    <button
      v-for="(name, mainPage) in names"
      :key="name"
      class="b-tab"
      :class="{ 'is-on': currentMainPage === mainPage }"
      @click="gotoPage([mainPage, 0])"
    >
      {{ name }}
    </button>
  </div>
</template>

<script>
import { mapState, mapActions } from "vuex"

export default {
  name: "Breadcrumbs",
  data() {
    return {
      // pageData.js의 pageList와 같은 순서
      names: ["시험 정보", "스타일", "글자 형식", "애니메이션"],
    }
  },
  methods: mapActions("pageData", ["gotoPage"]),
  computed: mapState("pageData", ["currentMainPage"]),
}
</script>
