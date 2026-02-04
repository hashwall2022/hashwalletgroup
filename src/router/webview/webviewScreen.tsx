import { StackScreenProps } from "@react-navigation/stack"
import { RootStackParamList } from ".."
import { BackHandler, Platform, StyleSheet, TouchableOpacity, View } from "react-native"
import BaseText from "../../components/text"
import { FC, useEffect, useRef, useState } from "react"
import { useSleep, useTheme, useWindowsChange } from "../../utils/hook"
import { MySafeAreaView } from "../../components/mySafeAreaView"
import { Header } from "../../components/header"
import WebView from "react-native-webview"
import { WebViewNavigationEvent, WebViewProgressEvent, WebViewErrorEvent, WebViewHttpErrorEvent, WebViewNavigation } from "react-native-webview/lib/WebViewTypes"
import { MoreIcon } from "../../components/icon/svg"


type WebViewScreenProps = StackScreenProps<RootStackParamList, 'WebViewScreen'>
export const WebViewScreen: FC<WebViewScreenProps> = ({ navigation, route }) => {
  const { themeConfig } = useTheme()
  const [title, setTitle] = useState('')
  const [webViewLoading, setWebViewLoading] = useState(-1)
  const { width } = useWindowsChange()
  const [canGoBack, setCanGoBack] = useState(false)
  const { sleep } = useSleep()
  const webviewRef = useRef<WebView>(null)
  const style = StyleSheet.create({
    loading: {
      height: 2,
      width: '100%',
      backgroundColor: themeConfig.bgColor,
    },
    LoadingContent: {
      height: 2,
    },
    btn: {
      alignItems: 'center',
      justifyContent: 'center',
      height: 50,
      width: 50,
    },
  })
  useEffect(() => {
    // 安卓返回按钮
    let backHandlerEvent: any = null
    if (Platform.OS === 'android') {
      backHandlerEvent = BackHandler.addEventListener('hardwareBackPress', () => {
        if (canGoBack) {
          webviewRef.current?.goBack()
          return true
        }
        return false
      })
    }
    return () => {
      backHandlerEvent?.remove()
    }
  }, [canGoBack])
  const handleLoadEnd = async (e: WebViewNavigationEvent | WebViewErrorEvent) => {
    // console.log('handleLoadEnd', e.nativeEvent);
    if (!e.nativeEvent.loading) {
      setCanGoBack(e.nativeEvent.canGoBack)
      setWebViewLoading(1)
      await sleep(500)
      setWebViewLoading(-1)
    }
  }
  const handleLoadProgress = async (e: WebViewProgressEvent) => {
    // console.log('handleLoadProgress', e.nativeEvent);
    setCanGoBack(e.nativeEvent.canGoBack)
    if (e.nativeEvent.title) setTitle(e.nativeEvent.title)
    if (e.nativeEvent.loading) {
      setWebViewLoading(e.nativeEvent.progress)
      if (e.nativeEvent.progress === 1) {
        await sleep(500)
        setWebViewLoading(-1)
      }
    }
  }
  const handleMenu = () => {
    navigation.navigate('WebviewMenuScreen', {
      url: route.params.url,
      showWallet: route.params.showWallet
    })
  }
  return <MySafeAreaView backgroundColor={themeConfig.bgColor}>
    <Header
      title={route.params.title || title}
      hideStatusBar
      isCloseIcon={!canGoBack}
      backEvent={() => { canGoBack ? webviewRef.current?.goBack() : navigation.goBack() }}
      rightBtn={<TouchableOpacity activeOpacity={0.8} style={style.btn} onPress={handleMenu}>
        <MoreIcon size={24} fill={themeConfig.black50} />
      </TouchableOpacity>}
    />
    {webViewLoading > 0 ? <View style={style.loading}><View style={[style.LoadingContent, { width: width * webViewLoading, backgroundColor: themeConfig.mainBgColor }]}></View></View> : null}
    <View style={{ flex: 1 }}>
      <WebView
        originWhitelist={['*']}
        ref={webviewRef}
        source={{ uri: route.params.url }}
        onLoadEnd={handleLoadEnd}
        onLoadProgress={handleLoadProgress}
      />
    </View>
  </MySafeAreaView>
}