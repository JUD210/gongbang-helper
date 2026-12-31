<template>
  <div v-if="notice" class="b-cover">
    <div
      class="b-notice"
      :class="{
        'b-notice--ask': notice.name === 'new',
        'b-notice--bad': !['saved', 'new'].includes(notice.name),
      }"
    >
      <template v-if="notice.name === 'saved'">
        <h2>저장했습니다</h2>

        <p v-if="notice.isCopied">
          위젯 주소를 복사했습니다.
        </p>
        <p v-else>
          위젯 주소는 저절로 복사되지 않았습니다. "주소 복사"를 누르거나 아래
          주소를 직접 복사해 주세요.
        </p>

        <dl>
          <div>
            <dt>위젯 주소</dt>
            <dd>{{ notice.url }}</dd>
            <CopyButton label="주소 복사" :text="notice.url"></CopyButton>
          </div>
          <div v-if="getWidgetSize.width">
            <dt>넣을 크기 (px)</dt>
            <dd>
              가로 {{ getWidgetSize.width }}, 세로 {{ getWidgetSize.height }}
            </dd>
          </div>
          <div>
            <dt>키 값</dt>
            <dd>{{ notice.key }}</dd>
            <CopyButton label="키 값 복사" :text="notice.key"></CopyButton>
          </div>
        </dl>

        <p>
          키 값과 위젯 주소를 공유하지 마세요. 저장된 내용이 손상될 수도
          있습니다.
        </p>

        <div class="b-notice__btns">
          <button class="b-btn b-btn--main" @click="showPrograms">
            방송 프로그램에 넣기
          </button>
          <button class="b-btn" @click="UPDATE_NOTICE(null)">닫기</button>
        </div>
      </template>

      <template v-else-if="notice.name === 'new'">
        <h2>새로운 위젯 생성</h2>

        <p v-if="keyToKeep">
          누르면 지금 화면의 내용은 사라집니다. 저장한 위젯은 아래 키 값으로
          다시 불러올 수 있습니다.
        </p>
        <p v-else>
          누르면 지금 화면의 내용은 사라집니다. 아직 저장하지 않아 다시 불러올
          수 없습니다.
        </p>

        <dl v-if="keyToKeep">
          <div>
            <dt>지금 키 값</dt>
            <dd>{{ keyToKeep }}</dd>
            <CopyButton label="키 값 복사" :text="keyToKeep"></CopyButton>
          </div>
        </dl>

        <div class="b-notice__btns">
          <button class="b-btn" @click="$emit('create')">
            새로운 위젯 생성
          </button>
          <button class="b-btn" @click="UPDATE_NOTICE(null)">닫기</button>
        </div>
      </template>

      <template v-else>
        <h2>{{ text.title }}</h2>

        <p v-if="notice.action === 'autoLoad' && notice.name !== 'emptyKey'">
          지금 보이는 것은 마지막에 쓰던 위젯이 아닙니다.
        </p>
        <p v-if="text.what">{{ text.what }}</p>
        <p v-if="notice.action === 'save'">
          {{ text.isAboutSaving ? "" : "저장하지 않았고, " }}주소도 복사하지
          않았습니다.
        </p>
        <p>
          <b>{{ text.todo }}</b>
        </p>
        <p>
          연락처:
          <a class="b-link" href="mailto:hyeogikarp@gmail.com"
            >hyeogikarp@gmail.com</a
          >
        </p>

        <div class="b-notice__btns">
          <button
            v-if="text.retry"
            class="b-btn b-btn--main"
            @click="$emit(text.retry)"
          >
            {{ text.retry === "save" ? "저장하고 주소 복사" : "불러오기" }}
          </button>
          <button
            v-if="text.canCreate && !isNew"
            class="b-btn"
            @click="UPDATE_NOTICE({ name: 'new' })"
          >
            새로운 위젯 생성
          </button>
          <button class="b-btn" @click="UPDATE_NOTICE(null)">닫기</button>
        </div>
      </template>
    </div>
  </div>
</template>

<script>
import CopyButton from "@/components/common/CopyButton.vue"

import { mapState, mapGetters, mapMutations } from "vuex"

// 이름은 store.js의 saveWidgetData와 loadWidgetData가 돌려주는 결과와 같다.
const TEXTS = {
  saveFailed: {
    isAboutSaving: true,
    title: "저장하지 못했습니다",
    todo:
      "이 화면을 닫지 말고 다시 저장해 주세요. 계속 안 되면 아래로 연락해 주세요.",
    retry: "save",
  },
  offlineSave: {
    isAboutSaving: true,
    title: "저장됐는지 확인하지 못했습니다",
    what: "인터넷 연결이 끊겼습니다.",
    todo: "이 화면을 닫지 말고, 인터넷 연결을 확인한 뒤 다시 저장해 주세요.",
    retry: "save",
  },
  offlineLoad: {
    title: "불러오지 못했습니다",
    what: "인터넷 연결이 끊겼습니다.",
    todo: "인터넷 연결을 확인한 뒤 다시 불러와 주세요.",
    retry: "load",
  },
  notLoaded: {
    isAboutSaving: true,
    title: "저장하지 않았습니다",
    what: "이 키 값에 이미 저장된 위젯을 덮어쓰지 않으려고 멈췄습니다.",
    todo:
      "먼저 불러온 뒤 고쳐서 저장해 주세요. 불러오면 지금 화면의 내용은 저장된 내용으로 바뀝니다.",
    retry: "load",
  },
  emptyKey: {
    title: "키 값을 넣어 주세요",
    todo: "키 값은 위젯 주소에서 마지막 / 뒤에 있는 글자입니다.",
    canCreate: true,
  },
  invalidKey: {
    title: "쓸 수 없는 키 값입니다",
    what: "키 값은 영어 소문자와 숫자로만 되어 있습니다.",
    todo:
      "키 값을 다시 복사해 넣어 주세요. 위젯 주소를 넣었다면 마지막 / 뒤에 있는 글자만 넣어 주세요.",
  },
  noWidget: {
    title: "이 키 값으로 저장된 위젯이 없습니다",
    todo: "키 값이 맞는지 확인해 주세요.",
    canCreate: true,
  },
  refused: {
    title: "불러오기가 막혔습니다",
    what: "키 값이 틀린 것은 아닙니다.",
    todo: "아래로 연락해 주세요.",
  },
  damaged: {
    title: "위젯의 내용을 읽지 못했습니다",
    what: "저장된 위젯은 남아 있습니다.",
    todo: "이 키 값으로 저장하지 말고 아래로 연락해 주세요.",
  },
}

export default {
  name: "NoticeBox",
  components: {
    CopyButton,
  },
  methods: {
    ...mapMutations(["UPDATE_NOTICE"]),

    showPrograms() {
      this.UPDATE_NOTICE(null)
      document.getElementById("programs").scrollIntoView()
    },
  },
  computed: {
    ...mapState(["notice", "newKey", "savedKey", "missingKey"]),
    ...mapState("uniqueId", ["uniqueId"]),
    ...mapGetters(["getWidgetSize"]),

    // 새로 만들기 전에 적어 둘 키 값. 저장된 위젯이 없는 키 값이면 적어 둘 것이 없다.
    keyToKeep() {
      if (this.savedKey) return this.savedKey
      const isUnused = this.isNew || this.uniqueId === this.missingKey

      return isUnused ? "" : this.uniqueId
    },
    // 이미 새 위젯을 만들고 있으면 새로 만들 것이 없다.
    isNew() {
      return this.newKey !== null && this.newKey === this.uniqueId
    },
    text() {
      return TEXTS[this.notice.name]
    },
  },
}
</script>
