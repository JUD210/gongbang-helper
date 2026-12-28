<template>
  <section class="b-intro">
    <div class="b-wrap">
      <AboutDDayWidget></AboutDDayWidget>
      <div class="b-two">
        <Maker></Maker>
        <MainFeatures></MainFeatures>
      </div>
      <HowToUse></HowToUse>
    </div>
  </section>
</template>

<script>
import AboutDDayWidget from "@/components/d_day_widget/intro/part/AboutDDayWidget.vue"
import Maker from "@/components/d_day_widget/intro/part/Maker.vue"
import MainFeatures from "@/components/d_day_widget/intro/part/MainFeatures.vue"
import HowToUse from "@/components/d_day_widget/intro/part/HowToUse.vue"

export default {
  components: {
    AboutDDayWidget,
    Maker,
    MainFeatures,
    HowToUse,
  },
}
</script>
