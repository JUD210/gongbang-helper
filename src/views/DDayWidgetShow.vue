<template>
  <!-- 불러오기 전이나 불러오지 못했을 때는 빈 화면으로 둔다. -->
  <div v-show="isLoaded">
    <DDayWidget></DDayWidget>
  </div>
</template>

<script>
import DDayWidget from "@/components/d_day_widget/output/DDayWidget.vue"
import { mapActions } from "vuex"

export default {
  props: {
    id: {
      type: [String],
      default: null,
    },
  },

  components: {
    DDayWidget,
  },

  data() {
    return {
      isLoaded: false,
    }
  },

  methods: {
    ...mapActions(["loadWidgetData"]),
  },

  created() {
    let p = this.$route.fullPath

    this.$store.dispatch(
      "uniqueId/updateUniqueId",
      p.slice(p.indexOf("/ddw/") + 5),
    )
    this.loadWidgetData({ isBroadcast: true }).then(result => {
      this.isLoaded = result === "loaded"
    })
  },
}
</script>
