<template>
  <div class="about_d_day_widget">
    <h2>D-day 위젯이란?</h2>

    <p>
      각종 시험의
      <b>D-day</b>를 간편하게 편집하여, <b>캠</b> 또는 <b>방송 프로그램</b>의
      <b>화면</b>에 띄우는 위젯입니다.
      <br />
      <br />
      캠스터디를 하며 열공하시는 여러분을 위해 만들어졌으며, 평생 완전
      무료입니다!
      <br />
      <br />
      <a
        href="https://www.youtube.com/watch?v=zoktT8kOy_A"
        target="_blank"
        rel="noopener"
        >[📺] 처음이신가요? 영상으로 사용법 보기 (약 6분)</a
      >
      <br />
      <br />
      <br />ex) ManyCam
      <br />
      <img
        class="example-image example-manycam"
        type="image"
        src="@/assets/image/example_manycam.png"
      />
      <br />
      <br />ex) OBS
      <br />
      <img
        class="example-image example-obs"
        type="image"
        src="@/assets/image/example_obs.png"
      />
      <br />
      <br />ex) XSplit
      <br />
      <img
        class="example-image example-xsplit"
        type="image"
        src="@/assets/image/example_xsplit.png"
      />
    </p>

    <br />

    <h2>만든 사람 / 연락처</h2>

    <p>
      안녕하세요, 잉혁킹입니다.
      <br />
      <br />
      2019년에 혼자 만든 도구인데, 아직 쓰시는 분들이 있다는 걸 최근에야
      알았습니다. 그래서 다시 손보고 있습니다.
      <br />
      <br />
      쓰다가 안 되는 게 있거나 필요한 게 있으면 메일 주세요. 읽어보고, 고칠 수
      있는 건 고치겠습니다.
    </p>

    <ul>
      <li>
        <a href="mailto:hyeogikarp@gmail.com">[📧] hyeogikarp@gmail.com</a>
      </li>
    </ul>

    <p>
      요즘은 직장에서 프로젝트 매니저 겸 리드 개발자로 일하고 있습니다. 직장
      밖에서는 제 회사인 <b>이루리(iruri)</b>를 운영하며 제품을 만들고 있습니다.
      <br />
      <br />
      이루리에 공부용 제품은 아직 없습니다. 지금은 성경 타자연습 '타닥 바이블'을
      가입 없이 바로 써볼 수 있습니다.
    </p>

    <ul>
      <li>
        <a href="https://iruri.today" target="_blank" rel="noopener"
          >[🌱] 이루리에서 만드는 것들 보기</a
        >
      </li>
      <li>
        <a href="https://www.youtube.com/@ihk_rpg" target="_blank" rel="noopener"
          >[📺] YouTube: 잉혁킹 키우기 RPG</a
        >
      </li>
    </ul>

    <br />
    <br />

    <button class="how-to-btn" @click="wantContribute = !wantContribute">
      개발 돕기 (Vue)
    </button>

    <div class="how-to-contribute" v-if="wantContribute">
      <p>
        공부방송 도우미는 Vue / Vue Router / VueX 를 활용하여 만들어졌습니다.
        <br />
        <br />DB를 제외한 모든 소스가 GitHub에 공개되어 있으므로, 개선하거나 추가할
        점이 보이시면 언제든지 말씀해주세요!
      </p>

      <ul>
        <li>
          <a
            href="https://github.com/JUD210/gongbang-helper"
            target="_blank"
            rel="noopener"
            >[👨‍💻] GitHub : 소스 파일 (DB 제외)</a
          >
        </li>
      </ul>

      <h4>Special Thanks to</h4>

      <ul>
        <li>
          <a
            href="https://www.youtube.com/channel/UC5F_d3cnqsl_6syKejWVWxw?sub_confirmation=1"
            target="_blank"
            rel="noopener"
          >
            내 옆자리 남자 The man sitting next to me
          </a>
        </li>
        <li>
          <a href="https://github.com/steelbear" target="_blank" rel="noopener">
            Alan Choi (steelbear)
          </a>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: "AboutDDayWidget",
  data() {
    return {
      wantContribute: false,
    }
  },
}
</script>

<style scoped>
.how-to-contribute {
  border-style: solid;
  border-width: 1px;
}

.how-to-btn,
.example-image {
  width: 100%;
}
</style>
