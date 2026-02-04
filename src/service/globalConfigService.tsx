import AsyncStorage from "@react-native-async-storage/async-storage"
import toolsManager from "../utils/nativeTools"
import { AppInfo } from "../appConfig"

export class GlobalConfigService {
  static AGREE_PRIVACY_POLICY = 'isAgreePrivacyPolicy'
  static CREATE_GLOBAL_PASSWORD = 'isCreateGlobalPassword'
  static LOCK_SCREEN = 'lockScreen'
  constructor() {
  }
  async init() {
    const globalConfig = {
      isAgreePrivacyPolicy: false,
      isCreateGlobalPassword: false,
      isOpenBiometric: false
    }
    const isAgreePrivacyPolicy = await AsyncStorage.getItem(GlobalConfigService.AGREE_PRIVACY_POLICY)
    const isOpenBiometric = await AsyncStorage.getItem(GlobalConfigService.CREATE_GLOBAL_PASSWORD)
    if (isAgreePrivacyPolicy) globalConfig.isAgreePrivacyPolicy = true
    try {
      // 判断是否开启了密码
      const p = await toolsManager?.getPassword(AppInfo.appName, GlobalConfigService.LOCK_SCREEN)
      if (p && p.length > 0) {
        globalConfig.isCreateGlobalPassword = true
        if (isOpenBiometric) globalConfig.isOpenBiometric = isOpenBiometric === 'true'
      }
    } catch (error) {
    }
    return globalConfig
  }
  async setAgreePrivacyPolicy(){
    await AsyncStorage.setItem(GlobalConfigService.AGREE_PRIVACY_POLICY, 'true')
  }
  async setGlobalPassword(password: string | null) {
    if (password === null) {
      await toolsManager?.deleteFile(GlobalConfigService.LOCK_SCREEN)
    }
    else {
      await toolsManager?.savePassword(password, AppInfo.appName, GlobalConfigService.LOCK_SCREEN)
    }
  }
  async setBiometric(isOpen: boolean) {
    await AsyncStorage.setItem(GlobalConfigService.CREATE_GLOBAL_PASSWORD, isOpen ? 'true' : 'false')
  }
}