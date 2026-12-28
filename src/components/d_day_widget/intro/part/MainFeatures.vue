<template>
  <div class="b-block">
    <h2>주요 기능</h2>
    <h3>D-day / 타이머 제공</h3>
    <img class="b-feature" src="@/assets/image/main_features.png" />
    <ul>
      <li>시험 정보 입력</li>
      <li>다양한 커스터마이징</li>
    </ul>
    <button class="b-btn" @click="wantContribute = !wantContribute">
      개발 돕기 (Vue)
    </button>
    <div v-if="wantContribute" class="b-contribute">
      <p>
        공부방송 도우미는 Vue / Vue Router / VueX 를 활용하여 만들어졌습니다.
      </p>
      <p>
        DB를 제외한 모든 소스가 GitHub에 공개되어 있으므로, 개선하거나 추가할
        점이 보이시면 언제든지 말씀해주세요!
      </p>
      <p>
        <a
          class="b-link"
          href="https://github.com/JUD210/gongbang-helper"
          target="_blank"
          rel="noopener"
          >[👨‍💻] GitHub : 소스 파일 (DB 제외)</a
        >
      </p>
      <h4>Special Thanks to</h4>
      <p>
        <a
          class="b-link"
          href="https://www.youtube.com/channel/UC5F_d3cnqsl_6syKejWVWxw?sub_confirmation=1"
          target="_blank"
          rel="noopener"
          >내 옆자리 남자 The man sitting next to me</a
        ><br />
        <a
          class="b-link"
          href="https://github.com/steelbear"
          target="_blank"
          rel="noopener"
          >Alan Choi (steelbear)</a
        >
      </p>
    </div>
  </div>
</template>

<script>
export default {
  name: "MainFeatures",
  data() {
    return {
      wantContribute: false,
    }
  },
}
</script>
