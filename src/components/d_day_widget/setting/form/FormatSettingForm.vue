<template>
  <div class="b-fields b-fields--one">
    <label class="b-field">
      <span>D-day 형식</span>
      <select :value="formatDDay" @change="updateFormat($event, 'formatDDay')">
        <option
          v-for="(format, index) in __formatDDays"
          :value="format"
          :key="index"
          >{{ format }}</option
        >
      </select>
    </label>

    <label class="b-field">
      <span>날짜 형식</span>
      <select :value="formatDate" @change="updateFormat($event, 'formatDate')">
        <option
          v-for="(format, index) in __formatDates"
          :value="format"
          :key="index"
          >{{ format }}</option
        >
      </select>
    </label>

    <label class="b-field">
      <span>타이머 글자 형식</span>
      <select
        :value="formatTimerString"
        @change="updateFormat($event, 'formatTimerString')"
      >
        <option
          v-for="(format, index) in __formatTimerStrings"
          :value="format"
          :key="index"
          >{{ format }}</option
        >
      </select>
    </label>
  </div>
</template>

<script>
import { mapState } from "vuex"

export default {
  name: "FormatSettingForm",
  methods: {
    updateFormat(event, attr) {
      this.$store.dispatch("formats/updateFormat", {
        attr: attr,
        value: event.target.value,
      })
    },
  },

  computed: mapState("formats", [
    "__formatDDays",
    "__formatDates",
    "__formatTimerStrings",

    "formatDDay",
    "formatDate",
    "formatTimerString",
  ]),
}
</script>
