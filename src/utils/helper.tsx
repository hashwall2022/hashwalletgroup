import { StackNavigationProp } from "@react-navigation/stack"
import toolsManager from "./nativeTools"


export const formatDateTime = (ts: number | string) => {
  const date = new Date(Number(ts))
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hour = date.getHours()
  const minute = date.getMinutes()
  const second = date.getSeconds()
  const fixZero = (num: number) => num < 10 ? `0${num}` : num
  return `${year}-${fixZero(month)}-${fixZero(day)} ${fixZero(hour)}:${fixZero(minute)}:${fixZero(second)}`
}

// 按照字符计算一个特定的颜色
export const stringToColor = (str: string) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const c = (hash & 0x00FFFFFF)
    .toString(16)
    .toUpperCase();

  return "#" + "00000".substring(0, 6 - c.length) + c;
}
// 传入一个颜色，判断颜色深浅而返回 black 或 white
export const getContrastYIQ = (hexcolor: string) => {
  hexcolor = hexcolor.replace("#", "");
  const r = parseInt(hexcolor.substr(0, 2), 16);
  const g = parseInt(hexcolor.substr(2, 2), 16);
  const b = parseInt(hexcolor.substr(4, 2), 16);
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  return yiq >= 128 ? "black" : "white";
}

export const mixColors = (hexBgColor: string, maskColorRgba: string) => {
  // 将HEX背景颜色转换为RGB
  const bgR = parseInt(hexBgColor.slice(1, 3), 16);
  const bgG = parseInt(hexBgColor.slice(3, 5), 16);
  const bgB = parseInt(hexBgColor.slice(5, 7), 16);

  // 解析maskColor的rgba值
  const maskValues = maskColorRgba.match(/rgba?\((\d+),\s*(\d+),\s*(\d+),\s*(\d*\.?\d+)\)/i);
  if (maskValues) {
    const maskR = parseInt(maskValues[1]);
    const maskG = parseInt(maskValues[2]);
    const maskB = parseInt(maskValues[3]);
    const maskA = parseFloat(maskValues[4]);

    // 计算混合后的颜色值
    const resultR = Math.round(bgR * (1 - maskA) + maskR * maskA);
    const resultG = Math.round(bgG * (1 - maskA) + maskG * maskA);
    const resultB = Math.round(bgB * (1 - maskA) + maskB * maskA);

    // 转换为HEX格式
    const resultHex = "#" + ((1 << 24) + (resultR << 16) + (resultG << 8) + resultB).toString(16).slice(1).toUpperCase();

    return resultHex;
  }
  return hexBgColor;
}

export const checkBio = async (navigation: StackNavigationProp<any, any>, openBio: boolean, callback: () => Promise<void>, noGoBack = false) => {
  if (!openBio) {
    navigation.navigate('LockScreen', { showBack: true, isNotFrist: true, autoUseBio: false, callback, noGoBack })
    return
  }
  const negativeButtonText = "Use passcode"
  try {
    const res = await toolsManager?.authenticateWithBiometrics({
      title: "Unlock with biometrics",
      negativeButtonText,
      requireConfirmation: false
    })
    toolsManager?.impactType(res ? 'success' : 'error')
    if (res) callback()
    else navigation.navigate('LockScreen', {
      showBack: true, isNotFrist: true, autoUseBio: false, callback, noGoBack
    })
  } catch (error: any) {
    if (negativeButtonText === error.message) {
      navigation.navigate('LockScreen', { showBack: true, isNotFrist: true, autoUseBio: false, callback, noGoBack })
    }

  }
}

// 隐藏一个字符串的中间内容，
export const hideString = (str: string, start = 4, end = 4) => {
  if (str.length <= start + end) return str
  return str.slice(0, start) + '****' + str.slice(-end)
}

// 格式化一个数字，保持小数点后n位,如果没有，则补0
export const formatNumber = (num: number | string, n = 2) => {
  return Number(num).toFixed(n)
}

// deep clone
export const deepClone = (obj: any) => {
  return JSON.parse(JSON.stringify(obj))
}