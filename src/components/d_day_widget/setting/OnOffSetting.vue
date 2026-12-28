<template>
  <div class="b-onoff" :class="{ 'is-open': isOpen }">
    <b class="b-onoff__title">ON / OFF</b>
    <button class="b-btn b-onoff__fold" @click="isOpen = !isOpen">
      ON / OFF {{ isOpen ? "▲" : "▼" }}
    </button>

    <div v-for="group in groups" :key="group[0].use" class="b-onoff__row">
      <label
        v-for="(part, index) in group"
        :key="part.use"
        class="b-check"
        :class="{
          'b-check--main': index === 0,
          'is-idle': index !== 0 && !onOffSwitches[group[0].use],
        }"
      >
        <input
          type="checkbox"
          :checked="onOffSwitches[part.use]"
          @change="updateOnOffSwitches({ attr: part.use })"
        />{{ part.name }}
      </label>
    </div>
  </div>
</template>

<script>
import { mapState, mapActions } from "vuex"

export default {
  name: "OnOffSetting",
  data() {
    return {
      // 휴대전화에서만 접혀 있다.
      isOpen: false,
      groups: [
        [
          { use: "useDDWDDayPart", name: "D-day" },
          { use: "useDDWDDayPartTitle", name: "제목" },
          { use: "useDDWDDayPartDDay", name: "일수" },
          { use: "useDDWDDayPartDate", name: "날짜" },
        ],
        [
          { use: "useDDWTimerPart", name: "타이머" },
          { use: "useDDWTimerPartNumber", name: "숫자" },
          { use: "useDDWTimerPartNumberString", name: "글자" },
        ],
      ],
    }
  },
  methods: mapActions("onOffSwitches", ["updateOnOffSwitches"]),
  computed: mapState(["onOffSwitches"]),
}
</script>
