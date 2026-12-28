<template>
  <div class="b-block" id="howto">
    <h2>사용법</h2>
    <p>
      <a
        class="b-link"
        href="https://www.youtube.com/watch?v=zoktT8kOy_A"
        target="_blank"
        rel="noopener"
        >[📺] 영상으로 사용법 보기 (약 6분)</a
      >
    </p>
    <p>
      2019년에 찍은 영상입니다. 지금은 위젯 만드는 화면의 배치가 다르고, ManyCam
      화면은 버전에 따라 다를 수 있습니다.
    </p>
    <div class="b-two">
      <div>
        <h3>만들기</h3>
        <ol>
          <li>ON / OFF 설정</li>
          <li>시험 정보 → 스타일 → 글자 형식 → 애니메이션 설정</li>
          <li>"저장하고 주소 복사" 버튼 클릭 (URL 자동 복사)</li>
        </ol>
      </div>
      <div>
        <h3>저장한 위젯 고치기</h3>
        <ol>
          <li>
            화면 위쪽의 "저장한 위젯 고치기"에서 "키 값" 칸에 위젯의 키 값을
            넣습니다. 위젯 주소에서 /ddw/ 뒤에 있는 글자입니다.
          </li>
          <li>"불러오기"를 누릅니다.</li>
          <li>내용을 고칩니다.</li>
          <li>
            "저장하고 주소 복사"를 누릅니다. 주소는 그대로이니, 방송
            프로그램에서 웹 소스를 새로고침하면 고친 위젯이 나옵니다.
          </li>
        </ol>
      </div>
    </div>
    <h3 id="programs">방송 프로그램에 넣기</h3>
    <p>"넣을 크기"는 미리보기 바로 아래에 나옵니다.</p>
    <div class="b-three">
      <div>
        <h4>OBS</h4>
        <ol>
          <li>"소스 목록"의 <b>+</b>를 누르고 "브라우저"를 새로 만듭니다.</li>
          <li>"URL"에 복사한 주소를 붙여 넣습니다.</li>
          <li>"너비"와 "높이"에 넣을 크기의 가로와 세로를 적습니다.</li>
          <li>
            "사용자 지정 CSS"에 처음 들어 있는 내용은 지우지 않습니다. 위젯
            바깥을 투명하게 하는 내용입니다.
          </li>
          <li>"확인"을 누릅니다.</li>
        </ol>
        <p>
          글자 그림자를 끄고 싶을 때만, "사용자 지정 CSS"에 처음 들어 있는 내용
          아래에 이 한 줄을 더합니다.
        </p>
        <code class="b-code"
          >.dDayWidget * { text-shadow: none !important; }</code
        >
      </div>
      <div>
        <h4>XSplit</h4>
        <ol>
          <li>"Add Source"에서 "Webpage"를 고릅니다.</li>
          <li>"URL"에 복사한 주소를 붙여 넣고 "OK"를 누릅니다.</li>
          <li>크기는 소스 설정의 "Layout" 탭에서 조절합니다.</li>
        </ol>
      </div>
      <div>
        <h4>ManyCam (Windows)</h4>
        <ol>
          <li>큰 방송 화면을 오른쪽 클릭해 "Web source URL"을 고릅니다.</li>
          <li>복사한 주소와 넣을 크기를 적습니다.</li>
        </ol>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "HowToUse",
}
</script>
