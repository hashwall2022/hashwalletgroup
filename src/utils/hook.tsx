import { useIsFocused } from "@react-navigation/native";
import { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import SlideBar from "slide-areas-module"
import { I18n } from "../i18n";
import { getTheme } from "../theme";
import { Dimensions, Keyboard, Platform, StatusBar } from "react-native";
import toolsManager from "./nativeTools";
import { appConfig } from "../appConfig";
import { ToastContext, ToastType } from "../store/toast";
import { GlobalContext } from "../store/globle";
import { WalletContext } from "../store/wallet";
import { SystemConfigContext } from "../store/system";

// use Tools hook
declare type Theme = 'dark' | 'light';
export const useStatusBar = (navigationBarTheme: Theme, navigationBarColor: string, statusBarTheme: Theme) => {
  const isFocused = useIsFocused()
  useEffect(() => {
    if (isFocused) SlideBar.getInstance().setBar({
      navigationBarTheme,
      navigationBarColor,
      statusBarTheme
    })
  }, [isFocused])
}
export const useWindowsChange = () => {
  const H = Dimensions.get('window').height
  const [width, setWidth] = useState(Dimensions.get('window').width)
  const [height, setHeight] = useState(Platform.select({ ios: H, android: H + (StatusBar.currentHeight || 0), default: H }))
  const [safeArea, setSafeArea] = useState({ top: appConfig.safeArea.top, bottom: appConfig.safeArea.bottom })
  const keyRef = useRef(0)
  useEffect(() => {
    const event = Dimensions.addEventListener('change', async (e) => {
      setWidth(e.window.width)
      setHeight(e.window.height)
      if (Platform.OS === 'ios') {
        keyRef.current++
        const currentKey = keyRef.current
        const res = await toolsManager?.getSafeArea()
        if (res && keyRef.current === currentKey) setSafeArea(res)
      }

    })
    return () => {
      event.remove()
    }
  }, [])
  return { width, height, safeArea }
}
export const useKeyboard = () => {
  const [keyboardHeight, setKeyboardHeight] = useState(0)
  useEffect(() => {
    // 监听键盘
    // 监听键盘出现和隐藏
    const keyboardShowListener = Keyboard.addListener(Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow', (e) => {
      setKeyboardHeight(e.endCoordinates.height)
    })
    const keyboardChangeListener = Keyboard.addListener(Platform.OS === 'ios' ? 'keyboardWillChangeFrame' : 'keyboardDidChangeFrame', (e) => {
      setKeyboardHeight(e.endCoordinates.height)
    })
    const keyboardHideListener = Keyboard.addListener(Platform.OS === 'ios' ? 'keyboardWillHide' : "keyboardDidHide", (e) => {
      setKeyboardHeight(0)
    })
    return () => {
      keyboardShowListener.remove()
      keyboardHideListener.remove()
      keyboardChangeListener.remove()
    }
  }, [])
  return { keyboardHeight }
}
export const useSleep = () => {
  const timeRef = useRef<NodeJS.Timeout | null>(null)
  useEffect(() => {
    return () => {
      if (timeRef.current) clearTimeout(timeRef.current)
    }
  }, [])
  const sleep = (time: number) => {
    return new Promise<void>(resolve => {
      timeRef.current = setTimeout(() => {
        resolve()
      }, time)
    })
  }
  return { sleep }
}
export const useToast = () => {
  const { toastState, setToast } = useContext(ToastContext)
  const timeRef = useRef<any>(null)
  const showToast = useCallback((content: string, type: ToastType, time: number = 3) => {
    if (timeRef.current) clearTimeout(timeRef.current)
    setToast({ content, type, state: 1 })
    if (time > 0) {
      timeRef.current = setTimeout(() => {
        timeRef.current = null
        // setToast({ content, type, state: 2 })
        setToast({ content, type, state: 2 })
      }, time * 1000)
    }

  }, [toastState])
  const hideToast = useCallback(() => {
    setToast({ ...toastState, state: 2 })
  }, [toastState])
  return { toastState, setToast, showToast, hideToast }
}
// use Store hook
export const useGlobalConfig = () => {
  const { config, agreePolicy, setGlobalPassword, setBiometric } = useContext(GlobalContext)
  return {
    globalConfig: config,
    agreePolicy,
    setBiometric,
    setGlobalPassword
  }
}
export const useWallet = () => {
  const { wallet, changeWallet } = useContext(WalletContext)
  return { wallet, changeWallet }
}
export const useI18n = () => {
  const { config, setConfig } = useContext(SystemConfigContext)
  const langTexts = useRef(['English', '简体中文', '繁體中文'])
  const textMap = I18n(config.lang)
  const langIndex = useMemo(() => {
    if (config.lang === 'zh') return 1
    if (config.lang === 'zh-hk') return 2
    return 0
  }, [config.lang])
  const changeLang = useCallback((lang: string) => {
    setConfig({ ...config, lang })
  }, [])
  return { textMap, changeLang, lang: config.lang, langTexts, langIndex }
}
export const useTheme = () => {
  const { config, setConfig } = useContext(SystemConfigContext)
  const themeConfig = getTheme(config.theme)
  const setTheme = useCallback((theme: string) => {
    setConfig({ ...config, theme })
  }, [config])
  return { theme: config.theme, setTheme, themeConfig }
}