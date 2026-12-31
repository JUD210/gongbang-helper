<template>
  <section class="b-sec" id="maker">
    <div class="b-wrap b-maker">
      <div>
        <h2>만든 사람 / 연락처</h2>
        <p>
          안녕하세요, 잉혁킹입니다.<br />
          평생 완전 무료입니다!<br />
          쓰다가 안 되는 게 있거나 필요한 게 있으면 메일 주세요.
        </p>
        <a
          class="b-btn b-btn--main b-maker__mail"
          href="mailto:hyeogikarp@gmail.com"
          >hyeogikarp@gmail.com</a
        >
        <div class="b-maker__links">
          <a href="https://hyuk.blog/about/" target="_blank" rel="noopener"
            >만든 사람 더 알아보기</a
          >
          <a
            href="https://www.youtube.com/@ihk_rpg"
            target="_blank"
            rel="noopener"
            >YouTube: 잉혁킹 키우기 RPG</a
          >
        </div>
      </div>

      <div class="b-products">
        <a
          class="b-product"
          href="https://iruri.today"
          target="_blank"
          rel="noopener"
        >
          <img src="@/assets/image/iruri.jpg" alt="" />
          <div>
            <b>이루리 (iruri)</b>
            <p>제가 운영하는 회사입니다. 만들고 있는 제품을 볼 수 있습니다.</p>
            <u>iruri.today 보기</u>
          </div>
        </a>
        <a
          class="b-product"
          href="https://liferpg.online"
          target="_blank"
          rel="noopener"
        >
          <img src="@/assets/image/liferpg.jpg" alt="" />
          <div>
            <b>인생 RPG</b>
            <p>
              이루리에서 만드는, 일상을 RPG처럼 기록하는 제품입니다. 첫 번째는
              성경 타자연습 '타닥 바이블'입니다.
            </p>
            <u>liferpg.online 보기</u>
          </div>
        </a>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "Maker",
}
</script>
