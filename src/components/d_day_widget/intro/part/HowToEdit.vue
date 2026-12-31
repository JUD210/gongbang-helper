<template>
  <section class="b-sec">
    <div class="b-wrap">
      <div class="b-sec__head">
        <h2>저장한 위젯 고치기</h2>
      </div>

      <div class="b-vals">
        <div class="b-vals__main">
          <b>마지막에 쓴 위젯은 같은 브라우저에서 저절로 열립니다</b>
          <p>다른 브라우저에서 고치려면 키 값을 넣어 불러오세요</p>
        </div>
        <CopyButton
          v-if="savedKey"
          label="키 값 복사"
          :text="savedKey"
        ></CopyButton>
      </div>

      <div class="b-guide b-guide--low">
        <GuideStep :no="1">
          <div slot="picture" class="b-pic b-pic--app">
            <div class="b-pic__bar">위젯 주소</div>
            <div class="b-pic__body">
              <div v-if="savedKey" class="b-url">
                {{ getWidgetUrl("") }}<mark>{{ savedKey }}</mark>
              </div>
              <div v-else class="b-url b-url--parts">
                <span>주소의 앞부분</span><mark>키 값</mark>
              </div>
            </div>
          </div>
          위젯 주소에서 맨 끝의 키 값 복사
          <template slot="note">
            마지막 / 뒤에 있는 글자입니다
          </template>
        </GuideStep>
        <GuideStep :no="2">
          <div slot="picture" class="b-pic b-pic--app">
            <div class="b-pic__bar">공부방송 도우미</div>
            <div class="b-pic__body b-pic__body--middle">
              <span>키 값</span>
              <em class="b-in">붙여 넣기</em>
              <em class="b-hit">불러오기</em>
            </div>
          </div>
          화면 위 "키 값"에 넣고 "불러오기"
          <!-- 휴대전화에서만 보인다. -->
          <span slot="note" class="b-phone-only">
            화면 위의 "저장한 위젯 고치기"를 눌러야 칸이 보입니다
          </span>
        </GuideStep>
        <GuideStep :no="3">
          <div slot="picture" class="b-pic b-pic--app b-pic--two">
            <div class="b-pic__bar">공부방송 도우미</div>
            <div class="b-pic__body">
              <em class="b-hit">저장하고 주소 복사</em>
            </div>
            <div class="b-pic__bar b-pic__bar--dark">OBS '브라우저' 속성</div>
            <div class="b-pic__body b-pic__body--dark">
              <em class="b-hit">현재 페이지의 캐시를 새로고침</em>
            </div>
          </div>
          고쳐서 저장하고, 방송 프로그램에서 새로고침
          <template slot="note">
            주소는 그대로입니다. XSplit은 소스 설정 창 위쪽의 "Refresh"를
            누르세요
          </template>
        </GuideStep>
      </div>
    </div>
  </section>
</template>

<script>
import CopyButton from "@/components/common/CopyButton.vue"
import getWidgetUrl from "@/components/common/getWidgetUrl"
import GuideStep from "@/components/d_day_widget/intro/part/GuideStep.vue"

import { mapState } from "vuex"

export default {
  name: "HowToEdit",
  components: {
    CopyButton,
    GuideStep,
  },
  methods: {
    getWidgetUrl,
  },
  computed: mapState(["savedKey"]),
}
</script>
