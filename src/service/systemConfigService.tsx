import toolsManager from "../utils/nativeTools"
import { Lang } from "../store/system"
const APP_LANG_KEY = 'APP_LANG_KEY'
const APP_IS_FIRST = 'APP_IS_FIRST'
export const getLang = async () => {
  const lang: string | undefined = await toolsManager?.getLang()
  let code: Lang = 'en'
  if (lang === 'zh') code = 'zh'
  else if (lang === 'zh-hk') code = 'zh-hk'
  return code
}
export class SystemConfigService {
  // lang: string = 'en'
  // theme: string = 'HashWallet'
  // isFirst: boolean = false

  constructor() {
  }
  async init() {
    // let lang = 'en'
    // const value = await AsyncStorage.getItem(APP_LANG_KEY)
    // // const isFirst = await AsyncStorage.getItem(APP_IS_FIRST)
    // if (value) lang = value
    // else {
    //   const lang = await getLang()
    //   changeLang(lang)
    // }
    // setLang(lang as Lang)
  }
}

