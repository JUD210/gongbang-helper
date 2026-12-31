---
version: alpha
name: 공부방송 도우미
description: 방송 옆에 띄워 두고 쓰는, 남색과 흰 판의 조용한 작업대
colors:
  primary: "#051824"
  on-primary: "#ffffff"
  primary-hover: "#123a52"
  surface: "#ffffff"
  surface-dim: "#eef2f4"
  surface-hover: "#e4ebef"
  on-surface: "#051824"
  on-surface-variant: "#4a5a66"
  on-surface-disabled: "#78828a"
  outline: "#7d8b95"
  outline-variant: "#cbd3d9"
  accent: "#ff4a4a"
  highlight: "#ffe292"
  link: "#005494"
  focus: "#007acc"
  success: "#1c7a4a"
  error: "#c82626"
  program-surface: "#1f2430"
  program-bar: "#2b3140"
  on-program: "#e8ebf0"
typography:
  headline-lg:
    fontFamily: Apple SD Gothic Neo, Malgun Gothic, Noto Sans KR, sans-serif
    fontSize: 27px
    fontWeight: 700
    lineHeight: 1.3
  headline-md:
    fontFamily: Apple SD Gothic Neo, Malgun Gothic, Noto Sans KR, sans-serif
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.55
  title-md:
    fontFamily: Apple SD Gothic Neo, Malgun Gothic, Noto Sans KR, sans-serif
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.55
  step-title:
    fontFamily: Apple SD Gothic Neo, Malgun Gothic, Noto Sans KR, sans-serif
    fontSize: 19px
    fontWeight: 700
    lineHeight: 1.4
  label-lg:
    fontFamily: Apple SD Gothic Neo, Malgun Gothic, Noto Sans KR, sans-serif
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.55
  body-md:
    fontFamily: Apple SD Gothic Neo, Malgun Gothic, Noto Sans KR, sans-serif
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.55
  label-md:
    fontFamily: Apple SD Gothic Neo, Malgun Gothic, Noto Sans KR, sans-serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.4
  code-md:
    fontFamily: Menlo, monospace
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: 6px
  md: 8px
  lg: 10px
spacing:
  xs: 8px
  sm: 14px
  md: 20px
  lg: 26px
  section: 44px
  section-mobile: 32px
  margin-desktop: 20px
  margin-mobile: 16px
  container-max: 1160px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    height: 48px
    padding: 0 20px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  button-save:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.title-md}"
    rounded: "{rounded.sm}"
    height: 56px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    height: 44px
    padding: 0 16px
  button-secondary-hover:
    backgroundColor: "{colors.surface-hover}"
    textColor: "{colors.on-surface}"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    height: 44px
    padding: 0 10px
  panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
  value-bar:
    backgroundColor: "{colors.surface-dim}"
    textColor: "{colors.on-surface-variant}"
    rounded: "{rounded.md}"
    padding: 12px 16px
  note:
    backgroundColor: "{colors.highlight}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    padding: 10px 12px
  dialog:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.lg}"
    padding: 22px 24px
    width: 520px
  program-picture:
    backgroundColor: "{colors.program-surface}"
    textColor: "{colors.on-program}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    height: 272px
---

최종 수정: 2026-12-31 21:32 +09:00

# 공부방송 도우미의 모양

만들기 화면의 모양을 정한다. 방송에 나가는 위젯의 모양은 이용자가 고르는 것이므로 여기서 정하지 않는다. 화면마다 무엇을 어디에 두는지는 [화면 기획](docs/pages.md)에 있다.

## Overview

방송 프로그램 옆에 펼쳐 둔 작업대 같은 화면이다. 옅은 회청색 바탕 위에 흰 판이 놓이고, 그 위에서 이용자가 만드는 위젯이 가장 눈에 띈다. 도구는 뒤로 물러난다. 꾸밈, 큰 사진, 움직임으로 시선을 끌지 않는다.

남색과 빨강은 기본 위젯에서 가져왔다. 남색은 타이머의 배경, 빨강은 D-day 글자의 색이다. 그래서 화면과 위젯이 한 제품으로 보인다.

글은 크고 짧다. 처음 온 사람이 설명을 읽지 않고도 다음에 누를 것을 알아보는 것이 이 모양의 목적이다.

## Colors

- **남색 (`primary`):** 맨 위 띠, 가장 중요한 버튼, 고른 항목, 본문 글자. 진한 면은 "지금 할 일"이나 "지금 고른 것"일 때만 쓴다.
- **흰색과 회청색 (`surface`, `surface-dim`):** 일하는 판은 흰색, 판 바깥과 값을 보여 주는 띠는 회청색이다.
- **회색 글자 (`on-surface-variant`):** 칸의 이름과 덧붙이는 말. 꼭 알아야 하는 말은 흐리게 쓰지 않는다.
- **선 (`outline`, `outline-variant`):** 누르거나 적는 것의 테두리는 진한 쪽, 구역을 나누는 선은 옅은 쪽이다.
- **빨강 (`accent`):** 지금 고른 탭의 밑줄과, 그림에서 누를 곳을 두르는 테두리. 작은 면적에만 쓴다.
- **노랑 (`highlight`):** 이용자가 봐야 할 곳. 주의 안내의 바탕, 그림에서 넣을 값, 새로 만들기 확인 창의 띠에 쓴다.
- **초록과 짙은 빨강 (`success`, `error`):** 안내 창의 윗띠에만 쓴다. 초록은 저장이 끝났을 때, 짙은 빨강은 저장하거나 불러오지 못했을 때다.
- **파랑 (`link`, `focus`):** 글 속의 링크와 키보드로 고른 자리의 테두리.
- **프로그램 그림의 색 (`program-surface`, `program-bar`, `on-program`):** 방송 프로그램의 창을 흉내 낸 그림 안에서만 쓴다.

## Typography

기기에 있는 한글 고딕을 쓴다. 바깥에서 글꼴을 받지 않으므로 글이 늦게 나타나지 않는다. 위젯 미리보기 안의 글꼴은 이용자가 고른 글꼴이다.

- 구역의 제목은 `headline-lg`, 휴대전화와 안내 창에서는 `headline-md`다.
- 그림 아래의 단계 글은 `step-title`, 그 밑의 덧붙이는 말은 `body-md`다.
- 본문, 버튼, 입력칸은 `body-md`다. 칸의 이름처럼 가장 작은 글도 `label-md`보다 작게 하지 않는다. 버전 표기와 고른 항목의 OFF 표시만 15px이다.
- 붙여 넣을 코드는 `code-md`다.
- 낱말 가운데서 줄을 바꾸지 않는다. 주소와 키 값만 칸에 맞게 끊는다.

## Layout & Spacing

내용은 `container-max` 안에 가운데로 둔다. 넓은 화면의 만드는 곳은 왼쪽 입력칸과 440px 너비의 오른쪽 판으로 나누고, 오른쪽 판은 스크롤을 따라온다.

| 폭 | 바뀌는 것 |
| --- | --- |
| 1100px 이하 | 오른쪽 판이 320px로 줄고 입력칸의 줄이 줄어든다 |
| 760px 이하 | 한 줄로 쌓는다. 미리보기는 위에, 저장 버튼은 아래에 붙는다 |
| 600px 이하 | 바깥 여백이 `margin-mobile`이 되고, 키 값 칸을 접어 둔다 |

만들기 아래의 구역은 위아래로 `section`만큼 띄우고 가는 선으로 나눈다. 휴대전화에서는 `section-mobile`이다. 단계 그림은 세 칸을 `lg` 간격으로 나란히 두고, 휴대전화에서는 위에서 아래로 쌓는다. 버튼과 칸 사이는 `xs`, 묶음 사이는 `sm`에서 `md`다.

## Elevation & Depth

평평하다. 판은 그림자 대신 `outline-variant` 선으로 구분한다. 화면 위에 뜨는 것은 안내 창 하나뿐이고, 뒤를 반투명한 남색으로 덮는다. 그림자는 방송 프로그램 그림 속의 메뉴에만 있다.

## Shapes

누르거나 적는 것은 `sm`, 판과 그림은 `md`, 안내 창은 `lg`로 둥글린다. 완전히 둥근 것은 단계 번호뿐이다.

## Motion & Micro-interaction

만들기 화면에는 꾸미는 움직임을 두지 않는다. 움직이는 것은 이용자가 고른 위젯의 애니메이션뿐이다. 복사 버튼은 누르면 1.5초 동안 "복사됨"으로 바뀌어 결과를 알린다.

## Voice & Content Strategy

- 할 일을 먼저, 짧게 쓴다. 제목이 말한 것을 본문에서 되풀이하지 않는다.
- 버튼에는 누르면 일어나는 일을 쓴다. "저장하고 주소 복사"처럼 쓴다.
- 방송 프로그램의 메뉴 이름은 그 프로그램에 보이는 그대로 따옴표 안에 쓴다.
- 영어로만 된 값에는 우리말을 앞에 붙인다. "나눔고딕 (Nanum Gothic)"처럼 쓴다.
- 지어낸 주소나 키 값을 보기로 보여 주지 않는다.

## Components

- **가장 중요한 버튼 (`button-primary`):** 한 구역에 하나만 둔다. 만드는 곳에서는 `button-save`가 그 버튼이고, 가장 크다.
- **그 밖의 버튼 (`button-secondary`):** 흰 바탕에 `outline` 테두리다. 같은 줄에 있는 같은 일의 버튼은 글자 길이가 달라도 크기가 같다.
- **쓸 수 없는 버튼:** 바탕을 `surface-dim`, 글자를 `on-surface-disabled`, 테두리를 `outline-variant`로 바꾼다.
- **고르는 버튼:** 스타일의 부분과 방송 프로그램. 고른 것은 남색 면에 흰 굵은 글자, 나머지는 흰 버튼이다. 탭은 면 대신 `accent` 밑줄을 쓴다.
- **입력칸 (`input`):** 이름을 칸의 위나 왼쪽에 늘 보이게 둔다.
- **값 띠 (`value-bar`):** 위젯 주소와 넣을 크기처럼 옮겨 적을 값. 이름은 작은 회색, 값은 굵은 남색이고 복사 버튼이 옆에 붙는다.
- **주의 안내 (`note`):** 노란 바탕에 굵은 한 줄로 무슨 일인지 적고, 바로 고칠 수 있으면 버튼을 안에 둔다.
- **안내 창 (`dialog`):** 윗띠 8px의 색으로 성공, 주의, 실패를 구분한다. 다음 할 일은 `button-primary`, "닫기"는 `button-secondary`다.
- **단계 그림 (`program-picture`):** 그림 하나에 할 일 하나를 담고, 누를 곳은 `accent` 4px 테두리, 넣을 값은 `highlight` 바탕으로 표시한다. 그림 아래에 남색 동그라미 번호와 짧은 글을 둔다. 방송에 나오는 모습은 직접 그린 책상 그림 위에 이용자의 위젯을 얹어 보여 준다.

## Do's and Don'ts

- Do: 누르거나 적는 것은 높이 44px 이상으로 둔다.
- Do: 남색 면은 한 구역에서 가장 중요한 버튼과 고른 것에만 쓴다. 여러 개면 무엇을 먼저 누를지 알 수 없다.
- Do: 같은 뜻에는 어느 자리에서나 같은 색과 같은 모양을 쓴다.
- Don't: 저장이 끝난 것이 아닌 창에 초록 띠를 쓰지 않는다.
- Don't: 긴 설명글로 화면을 채우지 않는다. 그림과 한 줄이면 되는 곳에 문단을 두지 않는다.
- Don't: 만들기 화면의 글꼴과 간격이 미리보기 속 위젯에 스며들게 하지 않는다. 방송에 나오는 모습과 달라진다.
