<template>
  <div class="b-fields b-fields--one">
    <label class="b-field">
      <span>애니메이션 종류</span>
      <select
        :value="animationType"
        @change="updateAnimation($event, 'animationType')"
      >
        <option v-for="type in __animationTypes" :value="type" :key="type">{{
          label(type)
        }}</option>
      </select>
    </label>

    <label class="b-field">
      <span>날짜 전환 주기 (초)</span>
      <input
        type="number"
        min="0.1"
        step="0.1"
        :value="Number(animationInterval)"
        @change="updateInterval"
        placeholder="날짜 전환 주기를 입력해주세요."
      />
    </label>
  </div>
</template>

<script>
import label from "@/components/d_day_widget/setting/labels"

import { mapState } from "vuex"

export default {
  name: "AnimationSettingForm",

  methods: {
    label,

    updateAnimation(event, attr) {
      this.$store.dispatch("animations/updateAnimation", {
        attr: attr,
        value: event.target.value,
      })
    },
    // 빈칸이나 0이면 쉬지 않고 바뀌므로 앞의 값으로 되돌린다.
    updateInterval(event) {
      if (Number(event.target.value) >= 0.1) {
        this.updateAnimation(event, "animationInterval")
      } else {
        event.target.value = Number(this.animationInterval)
      }
    },
  },

  computed: mapState("animations", [
    "animationType",
    "animationInterval",
    "__animationTypes",
  ]),
}
</script>
