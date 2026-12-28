<template>
  <header class="b-top">
    <div class="b-wrap b-top__row">
      <h1 class="b-top__name">
        공부방송 도우미 <small>v1.0 · Made by 잉혁킹</small>
      </h1>

      <!-- 주소의 #은 화면을 고르는 데 쓰므로, 같은 화면 안의 이동은 스크롤로 한다. -->
      <nav class="b-top__nav">
        <a href="#/" @click.prevent="scrollTo('about')">소개글</a>
        <a href="#/" @click.prevent="scrollTo('howto')">사용법</a>
        <a href="#/" @click.prevent="scrollTo('maker')">만든 사람 / 연락처</a>
      </nav>
    </div>
  </header>
</template>

<script>
export default {
  name: "NavBar",
  methods: {
    scrollTo(id) {
      document.getElementById(id).scrollIntoView()
    },
  },
}
</script>
