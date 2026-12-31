<template>
  <section class="b-intro">
    <HowToUse @save="$emit('save')"></HowToUse>
    <HowToEdit></HowToEdit>
    <Maker></Maker>

    <footer class="b-foot">
      <div class="b-wrap">
        <a
          href="https://github.com/JUD210/gongbang-helper"
          target="_blank"
          rel="noopener"
          >소스 코드 (GitHub)</a
        >
        <div>
          고마운 분들:
          <a
            href="https://www.youtube.com/channel/UC5F_d3cnqsl_6syKejWVWxw"
            target="_blank"
            rel="noopener"
            >내 옆자리 남자</a
          >,
          <a href="https://github.com/steelbear" target="_blank" rel="noopener"
            >Alan Choi</a
          >
        </div>
      </div>
    </footer>
  </section>
</template>

<script>
import "@/assets/css/d_day_widget/Introduction.css"

import HowToUse from "@/components/d_day_widget/intro/part/HowToUse.vue"
import HowToEdit from "@/components/d_day_widget/intro/part/HowToEdit.vue"
import Maker from "@/components/d_day_widget/intro/part/Maker.vue"

export default {
  name: "Introduction",
  components: {
    HowToUse,
    HowToEdit,
    Maker,
  },
}
</script>
