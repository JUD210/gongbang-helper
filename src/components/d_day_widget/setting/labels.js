// 저장되는 값은 그대로 두고, 고르는 목록에서만 우리말을 앞에 붙인다.
const LABELS = {
  normal: "보통",
  bold: "굵게",
  bolder: "더 굵게",
  lighter: "가늘게",

  center: "가운데",
  left: "왼쪽",
  right: "오른쪽",

  solid: "실선",
  dotted: "점선",
  dashed: "끊긴 선",
  double: "두 줄",
  groove: "파인 선",
  ridge: "솟은 선",
  inset: "들어간 모양",
  outset: "나온 모양",
  none: "없음",

  fade: "흐려졌다 나타나기",
  "fade-short": "흐려졌다 나타나기, 짧게",
  "fade-long": "흐려졌다 나타나기, 길게",
  "fade-strong": "많이 흐려졌다 나타나기",
  "fade-short-strong": "많이 흐려졌다 나타나기, 짧게",
  "fade-long-strong": "많이 흐려졌다 나타나기, 길게",
  "slide-fade": "흐리게 밀려오기",
  slide: "옆에서 밀려오기",

  "Jeju Gothic": "제주고딕",
  "Jeju Hallasan": "제주한라산",
  "Jeju Myeongjo": "제주명조",
  Hanna: "한나",
  "Nanum Gothic": "나눔고딕",
  "Nanum Gothic Coding": "나눔고딕코딩",
  "Nanum Brush Script": "나눔손글씨 붓",
  "Nanum Pen Script": "나눔손글씨 펜",
  "Nanum Myeongjo": "나눔명조",
  "KoPub Batang": "KoPub바탕",
  "Noto Sans KR": "본고딕",
  "sans-serif": "기본 고딕",
}

export default function label(value) {
  return LABELS[value] ? `${LABELS[value]} (${value})` : value
}
