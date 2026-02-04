import * as React from "react"
import { Platform, StatusBar } from "react-native"
import SlideBar from "slide-areas-module"
import toolsManager from "../utils/nativeTools"
import { appConfig } from "../appConfig"
import { ToastContext, ToastStateBase } from "./toast"
import { StartView } from "../components/null"
import { GlobalConfig, GlobalContext } from "./globle"
import { WalletContext } from "./wallet"
import { WalletETH } from "../interface"
import { globalConfigService, systemConfigService, walletService } from "../service"
import { SystemConfig, SystemConfigContext } from "./system"

interface Props {
  children?: React.ReactNode
}
export const Provider: React.FC<Props> = ({ children }) => {
  const [isInit, setIsInit] = React.useState(false)
  const [systemConfig, setSystemConfig] = React.useState<SystemConfig>({ lang: 'en', isFirst: false, theme: 'HashWallet' })
  const [toastState, setToast] = React.useState<ToastStateBase>({ content: '', state: 0, type: null })
  const [wallet, setWallet] = React.useState<WalletETH | null>(null)
  const [globalConfig, setGlobalConfig] = React.useState<GlobalConfig>({ isAgreePrivacyPolicy: false, isCreateGlobalPassword: false, isOpenBiometric: false })
  React.useEffect(() => {
    // 判断是否第一次进入 APP ，读取缓存
    initData()
  }, [])
  const initData = async () => {
    try {
      systemConfigService.init()
      setGlobalConfig(await globalConfigService.init())
      const wallet = await walletService.getCurrentWallet()
      console.log(wallet);
      
      if (wallet) {
        changeWallet(wallet)
      }
      await settingApp()
      setIsInit(true)
    } catch (error) {
      console.log(error);

    }
  }
  const settingApp = async () => {
    // 设置状态栏
    if (Platform.OS === 'android') SlideBar.getInstance().setBar({ navigationBarTheme: 'dark', navigationBarColor: "#ffffff", statusBarTheme: 'dark' })
    else { }
    try {
      // 获取安全区域
      if (Platform.OS === 'android') appConfig.safeArea.top = StatusBar.currentHeight || 0
      else {
        const res = await toolsManager?.getSafeArea()
        if (res) {
          appConfig.safeArea.top = res.top
          appConfig.safeArea.bottom = res.bottom
        }
      }
      // 检查是否支持生物识别
      const res = await toolsManager?.getBioType()
      // appConfig.bioType = 1
      if (res) appConfig.bioType = res
      // 获取当前版本
      const version = await toolsManager?.getVersion()
      if (version) appConfig.version = version
    } catch (error) {
      console.log(error);

    }
    toolsManager?.hideSplashScreen()
  }
  // store
  const agreePrivacyPolicy = async () => {
    try {
      setGlobalConfig({ ...globalConfig, isAgreePrivacyPolicy: true })
      await globalConfigService.setAgreePrivacyPolicy()
    } catch (error) {
      throw error
    }
  }
  const setGlobalPassword = async (password: string | null) => {
    try {
      setGlobalConfig({ ...globalConfig, isCreateGlobalPassword: password ? true : false })
      await globalConfigService.setGlobalPassword(password)
    } catch (error) {
      throw error
    }
  }
  const setBiometric = async (isOpen: boolean) => {
    try {
      setGlobalConfig({ ...globalConfig, isOpenBiometric: isOpen })
      await globalConfigService.setBiometric(isOpen)
    } catch (error) {
      throw error
    }
  }
  const changeWallet = React.useCallback(async (wallet: WalletETH | null) => {
    setWallet(wallet)
  }, [])
  return (
    <ToastContext.Provider value={{ toastState, setToast }}>
      <SystemConfigContext.Provider value={{ config: systemConfig, setConfig: setSystemConfig }}>
        <GlobalContext.Provider value={{ config: globalConfig, agreePolicy: agreePrivacyPolicy, setGlobalPassword, setBiometric }}>
          <WalletContext.Provider value={{ wallet, changeWallet }}>
            {isInit ? children : <StartView />}
          </WalletContext.Provider>
        </GlobalContext.Provider>
      </SystemConfigContext.Provider>
    </ToastContext.Provider>
  )
}