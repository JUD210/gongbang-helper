<template>
  <AnimationSettingForm
    v-if="getCurrentPage.split('-')[0] === 'Animations'"
  ></AnimationSettingForm>
</template>

<script>
import AnimationSettingForm from "@/components/d_day_widget/setting/form/AnimationSettingForm.vue"

import { mapGetters } from "vuex"

export default {
  name: "AnimationsSetting",
  components: {
    AnimationSettingForm,
  },
  computed: {
    ...mapGetters("pageData", ["getCurrentPage"]),
  },
}
</script>
