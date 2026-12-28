// 복사됐는지를 돌려준다. 저장을 기다린 뒤의 복사는 브라우저가 막을 수 있다.
export default function copyText(text) {
  const focused = document.activeElement
  const input = document.createElement("input")

  input.value = text
  input.readOnly = true
  input.className = "b-copy"
  document.body.appendChild(input)
  input.select()
  const isCopied = document.execCommand("copy")
  document.body.removeChild(input)

  if (focused) focused.focus({ preventScroll: true })
  return isCopied
}
