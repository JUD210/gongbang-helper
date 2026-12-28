const path = require("path")

module.exports = {
  presets: [
    [
      "@vue/app",
      {
        // Vue CLI 3.5.0은 시작 파일을 상대 경로로 넘겨 옛 브라우저용 보완 코드(Promise 등)를 빠뜨린다.
        entryFiles: [path.resolve(__dirname, "src/main.js")],
      },
    ],
  ],
}
