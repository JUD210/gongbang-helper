<!-- 그림 하나와 할 일 하나. 덧붙이는 말은 note 자리에 넣는다. -->
<template>
  <div class="b-step">
    <slot name="picture"></slot>
    <div class="b-step__text">
      <i>{{ no }}</i>
      <div>
        <b><slot></slot></b>
        <p v-if="$slots.note"><slot name="note"></slot></p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "GuideStep",
  props: {
    no: {
      type: Number,
      default: 1,
    },
  },
}
</script>
