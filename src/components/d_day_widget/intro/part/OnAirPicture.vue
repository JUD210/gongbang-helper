<!-- 지금 만들고 있는 위젯이 방송에 나오는 모습 -->
<template>
  <div class="b-pic">
    <DeskPicture></DeskPicture>
    <div ref="cast" class="b-stage__frame b-cast"></div>
  </div>
</template>

<script>
import DeskPicture from "@/components/d_day_widget/intro/part/DeskPicture.vue"

import { mapGetters } from "vuex"

const MAX_SCALE = 0.78
const MARGIN = 12

export default {
  name: "OnAirPicture",
  components: {
    DeskPicture,
  },
  methods: {
    // DDayWidget을 하나 더 두면 시험을 넘기는 타이머도 둘이 되므로, 미리보기의 위젯을 베껴 그린다.
    draw() {
      const { cast } = this.$refs
      const widget = document.querySelector(".b-stage .dDayWidget")
      if (!widget) return

      const copy = widget.cloneNode(true)
      // 바뀌는 중에 붙는 애니메이션 이름과 숨김은 베끼지 않는다.
      copy.className = "dDayWidget"
      copy.style.display = ""

      const { width, height } = this.getWidgetSize
      const scale = Math.min(
        MAX_SCALE,
        (this.$el.clientWidth - MARGIN * 2) / (width || 1),
        (this.$el.clientHeight - MARGIN * 2) / (height || 1),
      )
      cast.style.width = `${width}px`
      cast.style.height = `${height}px`
      cast.style.transform = `scale(${scale})`
      cast.textContent = ""
      cast.appendChild(copy)
    },
  },
  computed: mapGetters(["getWidgetSize"]),
  mounted() {
    this.draw()
    this.timer = window.setInterval(this.draw, 1000)
  },
  beforeDestroy() {
    window.clearInterval(this.timer)
  },
}
</script>
