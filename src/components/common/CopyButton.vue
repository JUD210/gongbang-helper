<template>
  <button class="b-btn" @click="copy">{{ result || label }}</button>
</template>

<script>
import copyText from "@/components/common/copyText"

export default {
  name: "CopyButton",
  props: {
    label: {
      type: String,
      default: "",
    },
    text: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      result: "",
    }
  },
  methods: {
    copy() {
      this.result = copyText(this.text) ? "복사됨" : "복사 안 됨"
      window.clearTimeout(this.timer)
      this.timer = window.setTimeout(() => (this.result = ""), 1500)
    },
  },
}
</script>
