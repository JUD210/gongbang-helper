<template>
  <div class="b-groups">
    <div
      v-for="group in groups"
      :key="group.name"
      class="b-group"
      :class="{ 'b-group--half': group.isHalf }"
    >
      <h3>{{ group.name }}</h3>

      <div class="b-fields">
        <label v-for="field in group.fields" :key="field.attr" class="b-field">
          <span>{{ field.label }}</span>

          <select
            v-if="field.type === 'font'"
            :value="getStyleAttr(styleFor, field.attr)"
            @change="updateStyle($event, field.attr)"
          >
            <option v-for="font in liveFonts" :value="font" :key="font">{{
              label(font)
            }}</option>
            <optgroup label="지금 받아지지 않는 글꼴">
              <option v-for="font in lostFonts" :value="font" :key="font">{{
                label(font)
              }}</option>
            </optgroup>
          </select>

          <select
            v-else-if="field.type === 'select'"
            :value="getStyleAttr(styleFor, field.attr)"
            @change="updateStyle($event, field.attr)"
          >
            <option
              v-for="value in $store.state.styles[field.list]"
              :value="value"
              :key="value"
              >{{ label(value) }}</option
            >
          </select>

          <input
            v-else-if="field.type === 'color'"
            type="color"
            :value="getStyleAttr(styleFor, field.attr)"
            @input="updateStyle($event, field.attr)"
          />

          <input
            v-else
            type="number"
            :min="field.min"
            :max="field.max"
            step="1"
            :value="getStyleAttr(styleFor, field.attr)"
            @input="updateNumber($event, field.attr)"
            @blur="restoreNumber($event, field.attr)"
          />
        </label>

        <p v-if="group.name === '글자' && isFontLost" class="b-hint">
          {{ label(getStyleAttr(styleFor, "font-family")) }} 글꼴은 지금
          받아지지 않아 다른 글꼴로 보입니다. 바꾸지 않으면 그대로 저장됩니다.
        </p>

        <div
          v-for="row in group.rows"
          :key="row.fields[0].attr"
          class="b-field b-field--row"
        >
          <span v-if="row.label">{{ row.label }}</span>
          <div class="b-four">
            <label v-for="field in row.fields" :key="field.attr"
              >{{ field.label
              }}<input
                type="number"
                min="0"
                max="1000"
                step="1"
                :value="getStyleAttr(styleFor, field.attr)"
                @input="updateNumber($event, field.attr)"
                @blur="restoreNumber($event, field.attr)"
            /></label>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { hexToRgba } from "hex-and-rgba"
import label from "@/components/d_day_widget/setting/labels"

import { mapState, mapGetters } from "vuex"

// 2026-12-28에 글꼴 파일의 주소가 모두 404였다. 저장된 위젯이 쓰고 있어도 값은 바꾸지 않는다.
const LOST_FONTS = [
  "Jeju Gothic",
  "Jeju Hallasan",
  "Jeju Myeongjo",
  "Hanna",
  "KoPub Batang",
]

const number = (attr, label, min, max) => ({ attr, label, min, max })
const select = (attr, label, list) => ({ attr, label, list, type: "select" })
const color = (attr, label) => ({ attr, label, type: "color" })

const GROUPS = [
  {
    name: "글자",
    fields: [
      { attr: "font-family", label: "글꼴", type: "font" },
      number("font-size", "글자 크기 (px)", 1, 1000),
      select("font-weight", "글자 두께", "__fontWeights"),
      select("text-align", "글자 정렬", "__textAligns"),
      color("color", "글자 색"),
      number("opacityForText", "글자 투명도 (%)", 0, 100),
    ],
  },
  {
    name: "배경",
    fields: [
      color("background-color", "배경 색"),
      number("opacityForBG", "배경 투명도 (%)", 0, 100),
    ],
  },
  {
    name: "크기",
    fields: [
      number("width", "가로 길이 (px)", 0, 2000),
      number("height", "세로 길이 (px)", 0, 2000),
    ],
  },
  {
    name: "위치",
    fields: [
      number("left", "수평 위치 (px)", -2000, 2000),
      number("bottom", "수직 위치 (px)", -2000, 2000),
    ],
  },
  {
    name: "테두리",
    fields: [
      color("border-color", "테두리 색"),
      number("opacityForBorder", "테두리 투명도 (%)", 0, 100),
      select("border-style", "테두리 종류", "__borderStyles"),
    ],
    rows: [
      {
        label: "테두리 폭 (px)",
        fields: [
          { attr: "border-left-width", label: "←" },
          { attr: "border-right-width", label: "→" },
          { attr: "border-top-width", label: "↑" },
          { attr: "border-bottom-width", label: "↓" },
        ],
      },
      {
        label: "테두리 다듬기 (px)",
        fields: [
          { attr: "border-top-left-radius", label: "↖" },
          { attr: "border-top-right-radius", label: "↗" },
          { attr: "border-bottom-left-radius", label: "↙" },
          { attr: "border-bottom-right-radius", label: "↘" },
        ],
      },
    ],
  },
  {
    name: "간격 (px)",
    fields: [],
    rows: [
      {
        fields: [
          { attr: "padding-left", label: "←" },
          { attr: "padding-right", label: "→" },
          { attr: "padding-bottom", label: "↑" },
          { attr: "padding-top", label: "↓" },
        ],
      },
    ],
  },
]

export default {
  name: "StyleSettingForm",
  props: {
    styleFor: {
      type: String,
      default: "",
    },
  },

  methods: {
    label,

    isApplicable(attr) {
      return attr in this.$store.state.styles[this.styleFor]
    },

    // 숫자를 고쳐 쓰는 동안 칸이 비면 앞의 값을 그대로 둔다.
    updateNumber(event, attr) {
      if (event.target.value !== "") this.updateStyle(event, attr)
    },
    restoreNumber(event, attr) {
      if (event.target.value === "") {
        event.target.value = this.getStyleAttr(this.styleFor, attr)
      }
    },

    updateStyle(event, attr) {
      let target = this.styleFor
      let value = event.target.value
      let maxValue = event.target.max
      let minValue = event.target.min

      value = Number(value) ? Number(value) : value
      maxValue = Number(maxValue) ? Number(maxValue) : maxValue
      minValue = Number(minValue) ? Number(minValue) : minValue

      if (typeof value != "string") {
        if (value > maxValue) {
          event.target.value = maxValue
          value = maxValue
        } else if (value < minValue) {
          event.target.value = minValue
          value = minValue
        }
      }

      try {
        if (
          [
            "font-size",

            "border-left-width",
            "border-right-width",
            "border-top-width",
            "border-bottom-width",

            "border-top-left-radius",
            "border-top-right-radius",
            "border-bottom-left-radius",
            "border-bottom-right-radius",

            "left",
            "bottom",

            "width",
            "height",

            "padding-left",
            "padding-right",
            "padding-bottom",
            "padding-top",
          ].includes(attr)
        ) {
          value = `${value}px`
        } else if (
          ["opacityForText", "opacityForBG", "opacityForBorder"].includes(attr)
        ) {
          value = (value / 100).toFixed(2)

          if (attr === "opacityForText") {
            this.$store.dispatch("styles/updateStyle", {
              target: target,
              attr: "color",
              value: this.getColorWithOpacity(
                this.$store.state.styles[target]["color"],
                value,
              ),
            })
          } else if (attr === "opacityForBG") {
            this.$store.dispatch("styles/updateStyle", {
              target: target,
              attr: "background-color",
              value: this.getColorWithOpacity(
                this.$store.state.styles[target]["background-color"],
                value,
              ),
            })
          } else if (attr === "opacityForBorder") {
            this.$store.dispatch("styles/updateStyle", {
              target: target,
              attr: "border-color",
              value: this.getColorWithOpacity(
                this.$store.state.styles[target]["border-color"],
                value,
              ),
            })
          }
        } else if (attr === "color") {
          value = hexToRgba(value).toString()
          value = this.getColorWithOpacity(
            value,
            this.$store.state.styles[target]["opacityForText"],
          )
        } else if (attr === "background-color") {
          value = hexToRgba(value).toString()
          value = this.getColorWithOpacity(
            value,
            this.$store.state.styles[target]["opacityForBG"],
          )
        } else if (attr === "border-color") {
          value = hexToRgba(value).toString()
          value = this.getColorWithOpacity(
            value,
            this.$store.state.styles[target]["opacityForBorder"],
          )
        }

        this.$store.dispatch("styles/updateStyle", {
          target,
          attr,
          value,
        })
      } catch (error) {
        alert(`오류 발생! 스크린샷과 함께 연락처로 문의해주세요. 
        StyleSettingForm-> ${error}`)
      }
    },

    getColorWithOpacity(color, opacity) {
      let type = color.slice(0, color.indexOf("("))
      // console.log(`opa:${opacity}`)

      if (type === "rgba") {
        let result = color.replace(
          color.slice(color.lastIndexOf(",") + 1),
          `${opacity})`,
        )

        // console.log(`return color: ${result}`)
        return result
      } else if (type === "rgb") {
        let result = color.replace("rgb", "rgba").replace(")", `,${opacity})`)

        // console.log(`return color: ${result}`)
        return result
      }
    },
  },
  computed: {
    ...mapState("styles", ["__fontFamilies"]),
    ...mapGetters("styles", ["getStyleAttr"]),

    // 고른 부분에 있는 설정만 남긴다. 두 칸짜리 묶음 둘은 한 줄에 나란히 둔다.
    groups() {
      const isPairWithSize = this.isApplicable("width")
      const isPairWithBG = this.isApplicable("background-color")
      const applicable = fields =>
        fields.filter(field => this.isApplicable(field.attr))

      return GROUPS.map(group => ({
        name: group.name,
        fields: applicable(group.fields),
        rows: (group.rows || [])
          .map(row => ({ ...row, fields: applicable(row.fields) }))
          .filter(row => row.fields.length),
        isHalf:
          group.name === "크기" ||
          (group.name === "배경" && !isPairWithSize) ||
          (group.name === "위치" && isPairWithBG),
      })).filter(group => group.fields.length || group.rows.length)
    },

    liveFonts() {
      return this.__fontFamilies.filter(font => !LOST_FONTS.includes(font))
    },
    lostFonts() {
      return this.__fontFamilies.filter(font => LOST_FONTS.includes(font))
    },
    isFontLost() {
      return LOST_FONTS.includes(
        this.getStyleAttr(this.styleFor, "font-family"),
      )
    },
  },
}
</script>
