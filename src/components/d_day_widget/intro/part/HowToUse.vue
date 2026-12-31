<template>
  <section class="b-sec" id="programs">
    <div class="b-wrap">
      <div class="b-sec__head">
        <h2>방송 프로그램에 넣기</h2>
        <div class="b-seg">
          <button
            v-for="name in ['OBS', 'XSplit', 'ManyCam']"
            :key="name"
            :class="{ 'is-on': program === name }"
            @click="program = name"
          >
            {{ name }}
          </button>
        </div>
      </div>

      <div class="b-vals">
        <div class="b-vals__main">
          <span>위젯 주소</span>
          <b v-if="savedKey" class="b-vals__url">{{
            getWidgetUrl(savedKey)
          }}</b>
          <p v-else>저장하면 여기에 나옵니다</p>
        </div>
        <CopyButton
          v-if="savedKey"
          class="b-btn--main"
          label="주소 복사"
          :text="getWidgetUrl(savedKey)"
        ></CopyButton>
        <!-- 휴대전화에서는 같은 버튼이 화면 아래에 붙어 있다. -->
        <button
          v-else
          class="b-btn b-btn--main b-vals__save"
          :disabled="working !== null"
          @click="$emit('save')"
        >
          {{ working === "save" ? "저장 중" : "저장하고 주소 복사" }}
        </button>
        <div v-if="size.width">
          <span>넣을 크기 (px)</span>
          <b>가로 {{ size.width }}, 세로 {{ size.height }}</b>
        </div>
      </div>

      <div v-if="program === 'OBS'" key="OBS" class="b-guide">
        <GuideStep :no="1">
          <div slot="picture" class="b-pic b-pic--dark">
            <div class="b-pic__bar b-pic__bar--add">
              소스 목록<em class="b-hit">+</em>
            </div>
            <div class="b-obs">
              <div class="b-pic__bar">소스 추가</div>
              <div class="b-obs__cols">
                <ul>
                  <li class="is-on">브라우저</li>
                  <li>이미지</li>
                  <li>장면</li>
                </ul>
                <div>
                  브라우저
                  <em class="b-hit">새로운 브라우저 추가하기</em>
                </div>
              </div>
            </div>
          </div>
          "소스 목록"의 +에서 "브라우저"를 고르고 "새로운 브라우저 추가하기"
          <template slot="note">
            옛 OBS에서는 이름을 정하는 창이 나옵니다. 그대로 "확인"을 누르세요
          </template>
        </GuideStep>
        <GuideStep :no="2">
          <div slot="picture" class="b-pic b-pic--dark">
            <div class="b-pic__bar">'브라우저' 속성</div>
            <div class="b-pic__form">
              <span>URL</span>
              <em class="b-in">복사한 주소 붙여 넣기</em>
              <span>너비</span>
              <em class="b-in b-in--no">{{ size.width }}</em>
              <span>높이</span>
              <em class="b-in b-in--no">{{ size.height }}</em>
              <span>사용자<br />지정 CSS</span>
              <em class="b-in b-in--off">그대로 두기</em>
            </div>
            <div class="b-pic__btns"><em class="b-hit">확인</em></div>
          </div>
          복사한 주소와 크기를 넣고 "확인"
          <template slot="note">
            CSS 칸은 지우지 마세요. 지우면 위젯 바깥이 투명해지지 않습니다
          </template>
        </GuideStep>
        <GuideStep :no="3">
          <OnAirPicture slot="picture"></OnAirPicture>
          방송에 나옵니다
        </GuideStep>
      </div>

      <div v-else-if="program === 'XSplit'" key="XSplit" class="b-guide">
        <GuideStep :no="1">
          <div slot="picture" class="b-pic b-pic--dark">
            <ul class="b-menu b-menu--up">
              <li>Text</li>
              <li class="is-on">Webpage</li>
              <li>Video file</li>
            </ul>
            <div class="b-pic__bar b-pic__bar--bottom">
              <em class="b-hit">Add Source</em>
            </div>
          </div>
          "Add Source"에서 "Webpage"
        </GuideStep>
        <GuideStep :no="2">
          <div slot="picture" class="b-pic b-pic--dark">
            <div class="b-pic__bar">Add Webpage URL</div>
            <div class="b-pic__form b-pic__form--one">
              <span>URL</span>
              <em class="b-in">복사한 주소 붙여 넣기</em>
            </div>
            <div class="b-pic__btns">
              <em class="b-hit">OK</em><em class="b-no">Cancel</em>
            </div>
          </div>
          복사한 주소를 넣고 "OK"
        </GuideStep>
        <GuideStep :no="3">
          <OnAirPicture slot="picture"></OnAirPicture>
          방송에 나옵니다
          <template slot="note">
            크기는 소스 설정의 "Layout" 탭에서 맞춥니다
          </template>
        </GuideStep>
      </div>

      <div v-else key="ManyCam" class="b-guide">
        <GuideStep :no="1">
          <div slot="picture" class="b-pic">
            <DeskPicture></DeskPicture>
            <ul class="b-menu b-menu--center">
              <li>Color Source</li>
              <li class="is-on">Web source URL</li>
              <li>RTMP servers</li>
            </ul>
          </div>
          큰 방송 화면을 오른쪽 클릭해
          <span class="b-nowrap">"Web source URL"</span>
          <template slot="note">
            Windows에서만 됩니다
          </template>
        </GuideStep>
        <GuideStep :no="2">
          <div slot="picture" class="b-pic b-pic--light">
            <div class="b-pic__form b-pic__form--one">
              <span>Web source URL</span>
              <em class="b-in">복사한 주소 붙여 넣기</em>
              <div class="b-pic__pair">
                <div>
                  <span>Page width</span>
                  <em class="b-in">{{ size.width }}</em>
                </div>
                <div>
                  <span>Page height</span>
                  <em class="b-in">{{ size.height }}</em>
                </div>
              </div>
            </div>
            <div class="b-pic__btns">
              <em class="b-hit">OK</em><em class="b-no">Cancel</em>
            </div>
          </div>
          복사한 주소와 크기를 넣고 "OK"
        </GuideStep>
        <GuideStep :no="3">
          <OnAirPicture slot="picture"></OnAirPicture>
          방송에 나옵니다
        </GuideStep>
      </div>

      <details v-show="program === 'OBS'" class="b-more">
        <summary>글자 그림자 끄기</summary>
        <div>
          <p>
            OBS의 "사용자 지정 CSS"에서, 처음 들어 있는 내용 아래에 붙여
            넣으세요.
          </p>
          <code>{{ noShadow }}</code>
          <CopyButton label="복사" :text="noShadow"></CopyButton>
        </div>
      </details>
    </div>
  </section>
</template>

<script>
import CopyButton from "@/components/common/CopyButton.vue"
import getWidgetUrl from "@/components/common/getWidgetUrl"
import DeskPicture from "@/components/d_day_widget/intro/part/DeskPicture.vue"
import GuideStep from "@/components/d_day_widget/intro/part/GuideStep.vue"
import OnAirPicture from "@/components/d_day_widget/intro/part/OnAirPicture.vue"

import { mapState, mapGetters } from "vuex"

export default {
  name: "HowToUse",
  components: {
    CopyButton,
    DeskPicture,
    GuideStep,
    OnAirPicture,
  },
  data() {
    return {
      program: "OBS",
      noShadow: ".dDayWidget * { text-shadow: none !important; }",
    }
  },
  methods: {
    getWidgetUrl,
  },
  computed: {
    ...mapState(["working", "savedKey"]),
    ...mapGetters({ size: "getWidgetSize" }),
  },
}
</script>
