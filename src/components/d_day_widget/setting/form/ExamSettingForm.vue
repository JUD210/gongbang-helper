<template>
  <div class="b-exam">
    <span class="b-exam__no">#{{ index + 1 }}</span>
    <input
      type="text"
      :value="getExamTitleById(index)"
      @input="updateExam($event, 'examTitle')"
      placeholder="시험명을 입력해주세요."
    />
    <input
      type="date"
      :value="getExamDateById(index)"
      @input="updateDate"
      @blur="restoreDate"
    />
    <button class="b-btn" :disabled="index === 0" @click="order('up')">
      ↑
    </button>
    <button
      class="b-btn"
      :disabled="index === examsData.length - 1"
      @click="order('down')"
    >
      ↓
    </button>
    <button
      class="b-btn"
      :disabled="examsData.length === 1"
      @click="removeExam(index)"
    >
      삭제
    </button>
  </div>
</template>

<script>
import { mapState, mapGetters, mapActions } from "vuex"

export default {
  name: "ExamSettingForm",
  props: {
    index: {
      type: Number,
      default: 9999,
    },
  },

  methods: {
    ...mapActions("exams", ["removeExam", "orderExam", "updateIndexSelector"]),

    updateExam(event, attr) {
      this.$store.dispatch("exams/updateExam", {
        index: this.index,
        attr: attr,
        value: event.target.value,
      })
      this.updateIndexSelector(this.index)
    },
    // 날짜를 고쳐 쓰는 동안 칸이 비면 앞의 날짜를 그대로 둔다.
    updateDate(event) {
      if (event.target.value) this.updateExam(event, "examDate")
    },
    restoreDate(event) {
      if (!event.target.value) {
        event.target.value = this.getExamDateById(this.index)
      }
    },
    order(cmd) {
      this.orderExam({ cmd, currentIndex: this.index })
    },
  },
  computed: {
    ...mapState("exams", ["examsData"]),
    ...mapGetters("exams", ["getExamTitleById", "getExamDateById"]),
  },
}
</script>
