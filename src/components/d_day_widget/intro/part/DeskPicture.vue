<!-- 방송 화면을 보여 주는 그림의 바탕. 바깥 사진을 쓰지 않고 직접 그렸다. -->
<template>
  <svg
    class="b-desk"
    viewBox="0 0 740 500"
    preserveAspectRatio="xMidYMid slice"
  >
    <rect width="740" height="500" fill="#e9e1d5" />
    <rect y="215" width="740" height="285" fill="#b98a5e" />
    <path d="M0 215h740v9H0z" fill="#a1754c" />
    <g stroke="#ab7d53" stroke-width="2">
      <path d="M0 300h740M0 392h740" />
    </g>
    <rect x="60" y="0" width="190" height="130" fill="#cfe3ee" />
    <path
      d="M60 0h190v130H60zM155 0v130M60 62h190"
      fill="none"
      stroke="#fff"
      stroke-width="9"
    />
    <path
      d="M606 222V96l-76-52"
      fill="none"
      stroke="#39434d"
      stroke-width="11"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path d="M548 22l-66 62 58 22z" fill="#f2b632" />
    <ellipse cx="606" cy="226" rx="48" ry="12" fill="#39434d" />
    <path d="M482 86l-74 176h190l-56-154z" fill="#fff6cf" opacity=".5" />
    <g>
      <rect x="286" y="186" width="124" height="20" rx="3" fill="#3f6f8f" />
      <rect x="296" y="166" width="108" height="20" rx="3" fill="#c95d4c" />
      <rect x="290" y="146" width="116" height="20" rx="3" fill="#5f8a63" />
      <rect x="286" y="206" width="124" height="14" rx="3" fill="#efe7da" />
    </g>
    <g transform="translate(392 262)">
      <path
        d="M0 24L36 0h132l12 14 12-14h132l30 24-20 176H176H-26z"
        fill="#6b4a30"
      />
      <path d="M8 20L42 2h122l14 14-4 172H-14z" fill="#fffdf8" />
      <path d="M178 16l14-14h122l30 18 -14 168H174z" fill="#fbf7ee" />
      <path d="M178 16l-4 172" stroke="#d8cfbf" stroke-width="3" />
      <g stroke="#a9b8c4" stroke-width="4">
        <path d="M40 34h104M36 58h108M32 82h112M28 106h70" />
        <path d="M204 34h96M204 58h104M204 82h108M204 106h110M204 130h64" />
      </g>
      <path d="M36 53h72v11H34z" fill="#ffe292" />
      <path
        d="M250 166l96-62"
        stroke="#1f4e79"
        stroke-width="11"
        stroke-linecap="round"
      />
      <path
        d="M250 166l-15 10"
        stroke="#222"
        stroke-width="5"
        stroke-linecap="round"
      />
    </g>
    <g transform="translate(666 236)">
      <path d="M0 0h54v62q0 16-16 16H16Q0 78 0 62z" fill="#fff" />
      <path
        d="M54 14h8q14 0 14 18t-14 18h-8"
        fill="none"
        stroke="#fff"
        stroke-width="8"
      />
      <ellipse cx="27" cy="2" rx="27" ry="7" fill="#6b4226" />
    </g>
  </svg>
</template>

<script>
export default {
  name: "DeskPicture",
}
</script>
