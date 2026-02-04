import en from './en.json'
import zh from './zh.json'
import zh_hk from './zh-hk.json'
const I18N: any = {
  en,
  zh,
  'zh-hk': zh_hk
}

export const I18n = (lang: string) => {
  let maps = I18N['en']
  // let code = lang.toLocaleLowerCase()
  // if (code !== 'en' && Object.prototype.hasOwnProperty.call(I18N, code)) maps = I18N[code]
  return (text: string) => maps[text] || text
}