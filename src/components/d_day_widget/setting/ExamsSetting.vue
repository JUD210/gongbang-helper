<template>
  <div v-if="getCurrentPage.split('-')[0] === 'Exams'">
    <div class="b-exam b-exam--head">
      <span></span>
      <span>제목</span>
      <span>날짜</span>
    </div>

    <ExamSettingForm
      v-for="(exam, index) in examsData"
      :key="index"
      :index="index"
    ></ExamSettingForm>

    <button class="b-btn b-add" @click="addExam">+ 시험 추가</button>
  </div>
</template>

<script>
import ExamSettingForm from "@/components/d_day_widget/setting/form/ExamSettingForm.vue"

import { mapState, mapActions, mapGetters } from "vuex"

export default {
  name: "ExamsSetting",
  components: {
    ExamSettingForm,
  },
  methods: { ...mapActions("exams", ["addExam"]) },
  computed: {
    ...mapState("exams", ["examsData"]),
    ...mapGetters("pageData", ["getCurrentPage"]),
  },
}
</script>
