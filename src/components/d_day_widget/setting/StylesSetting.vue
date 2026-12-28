<template>
  <div v-if="getCurrentPage.split('-')[0] === 'Styles'">
    <div class="b-parts">
      <template v-for="group in groups">
        <b :key="group.name">{{ group.name }}</b>
        <div :key="group.use" class="b-parts__row">
          <button
            v-for="part in group.parts"
            :key="part.page"
            class="b-part"
            :class="{ 'is-on': part.page === currentSubPage }"
            @click="gotoPage([1, part.page])"
          >
            {{ part.name }}
            <small v-if="!onOffSwitches[group.use] || !onOffSwitches[part.use]"
              >OFF</small
            >
          </button>
        </div>
      </template>
    </div>

    <StyleSettingForm :key="styleFor" :styleFor="styleFor"></StyleSettingForm>
  </div>
</template>

<script>
import StyleSettingForm from "@/components/d_day_widget/setting/form/StyleSettingForm.vue"

import { mapState, mapGetters, mapActions } from "vuex"

export default {
  name: "StylesSetting",
  components: {
    StyleSettingForm,
  },
  data() {
    return {
      // page는 pageData.js의 스타일 쪽 순서와 같다.
      groups: [
        {
          name: "D-day",
          use: "useDDWDDayPart",
          parts: [
            { page: 0, name: "배경", use: "useDDWDDayPart" },
            { page: 1, name: "제목", use: "useDDWDDayPartTitle" },
            { page: 2, name: "일수", use: "useDDWDDayPartDDay" },
            { page: 3, name: "날짜", use: "useDDWDDayPartDate" },
          ],
        },
        {
          name: "타이머",
          use: "useDDWTimerPart",
          parts: [
            { page: 4, name: "배경", use: "useDDWTimerPart" },
            { page: 5, name: "숫자", use: "useDDWTimerPartNumber" },
            { page: 6, name: "글자", use: "useDDWTimerPartNumberString" },
          ],
        },
      ],
    }
  },
  methods: mapActions("pageData", ["gotoPage"]),
  computed: {
    ...mapState(["onOffSwitches"]),
    ...mapState("pageData", ["currentSubPage"]),
    ...mapGetters("pageData", ["getCurrentPage"]),

    styleFor() {
      return `styleDDW${this.getCurrentPage.split("-")[1]}`
    },
  },
}
</script>
