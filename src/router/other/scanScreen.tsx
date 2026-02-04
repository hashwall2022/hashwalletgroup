import { StackScreenProps } from "@react-navigation/stack"
import { RootStackParamList } from ".."
import { Animated, Platform, StatusBar, StyleSheet, Switch, TouchableOpacity, View } from "react-native"
import BaseText from "../../components/text"
import { FC, useEffect, useRef, useState } from "react"
import permissionsTools from "../../utils/nativePermissionsTools"
import { useStatusBar, useTheme, useWindowsChange } from "../../utils/hook"
import { CloseIcon, FlashOffIcon, FlashOnIcon, ImageIcon } from "../../components/icon/svg"
import QRCameraView from "../../utils/QRCameraView"
import { useIsFocused } from "@react-navigation/native"
import { GroupIcon, Intersect, ScanBox } from "../../components/icon/scanBox"
import toolsManager from "../../utils/nativeTools"

type ScanScreenProps = StackScreenProps<RootStackParamList, 'ScanScreen'>
export const ScanScreen: FC<ScanScreenProps> = ({ navigation, route }) => {
  const { themeConfig } = useTheme()
  const { safeArea, width, height } = useWindowsChange()
  useStatusBar('dark', '#000000', 'light')
  const [hasPermission, setHasPermission] = useState<number>(0)
  const [isSessionActive, setIsSessionActive] = useState(false)
  const [flashMode, setFlashMode] = useState(false)
  //  FIX: 安卓上渲染这些 SVG 会导致路由切换时卡顿，因此需要延迟
  const [isRenderSvg, setIsRenderSvg] = useState(Platform.OS === 'ios')
  const isFocused = useIsFocused()
  const moveAnimation = useRef(new Animated.Value(0)).current
  const blockHeight = (width - 100) * 81 / 278
  const flagRef = useRef(false)
  const delayTime = 500
  const delayTimeRef = useRef<any>(null)
  const style = StyleSheet.create({
    backBtn: {
      width: 48,
      height: 48,
      position: 'absolute',
      top: safeArea.top + 20,
      left: 20,
      justifyContent: 'center',
      alignItems: 'center'
    },
    deniedBox: {
      height,
      width,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      position: 'absolute',
      top: 0,
      left: 0,
    },
    deniedBoxAlert: {
      padding: 20,
      borderRadius: 10,
      width: width - 80,
      backgroundColor: themeConfig.bgColor,
    },
    deniedTitle: {
      color: themeConfig.titleColor,
      fontSize: 20,
      marginBottom: 10
    },
    deniedDesc: {
      color: themeConfig.descColor,
      fontSize: 16
    },
    btnArr: {
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 20
    },
    btn: {
      paddingVertical: 15,
      paddingHorizontal: 20,
      borderRadius: 10,
      backgroundColor: themeConfig.mainBgColor,
    },
    btnText: {
      fontSize: 16,
      color: themeConfig.descColor
    },
    btnCancel: {
      backgroundColor: themeConfig.black10
    },
    circleBtn: {
      backgroundColor: themeConfig.white30,
      width: 48,
      height: 48,
      borderRadius: 24,
      position: 'absolute',
      bottom: safeArea.bottom > 0 ? safeArea.bottom + 50 : 70,
      justifyContent: 'center',
      alignItems: 'center'
    },
    container: {
      flex: 1,
      position: 'relative',
      // backgroundColor: themeConfig.black70,
    },
    box: {
      position: 'absolute',
      width,
      height: height + (StatusBar.currentHeight || 0),
      left: 0,
      top: 0,
    },
    intersectTopLeft: {
      position: 'absolute',
      top: (height - (width - 100)) * 0.5,
      left: (width - (width - 100)) * 0.5,
    },
    intersectTopRight: {
      position: 'absolute',
      top: (height - (width - 100)) * 0.5,
      right: (width - (width - 100)) * 0.5,
      transform: [{ rotate: '90deg' }]
    },
    intersectBottomLeft: {
      position: 'absolute',
      bottom: (height - (width - 100)) * 0.5 + (Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0),
      left: (width - (width - 100)) * 0.5,
      transform: [{ rotate: '-90deg' }]
    },
    intersectBottomRight: {
      position: 'absolute',
      bottom: (height - (width - 100)) * 0.5 + (Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0),
      right: (width - (width - 100)) * 0.5,
      transform: [{ rotate: '180deg' }]
    },
    slideBox: {
      position: 'absolute',
      top: (height - (width - 100)) * 0.5,
      left: (width - (width - 100)) * 0.5,
      width: width - 100,
      height: width - 100,
      overflow: 'hidden',
      borderRadius: 16,
    }
  })
  useEffect(() => {
    setIsSessionActive(isFocused)
  }, [isFocused])
  const animate = () => {
    moveAnimation.setValue(0);
    Animated.timing(moveAnimation, {
      toValue: - ((width - 100) + blockHeight),
      duration: 2000, // 动画持续时间
      useNativeDriver: true, // 启用原生动画驱动
    }).start(() => {
      animate(); // 动画完成后，递归调用来重复动画
    });
  }
  useEffect(() => {
    if (hasPermission) {
      animate()
      delayTimeRef.current = setTimeout(() => {
        setIsRenderSvg(true)
      }, delayTime)
    }
  }, [hasPermission])
  useEffect(() => {
    checkPermission()
    return () => {
      if (delayTimeRef.current) clearTimeout(delayTimeRef.current)
    }
  }, [])
  const checkPermission = async () => {
    try {
      const res = await permissionsTools?.checkCameraAccess()

      if (res === 'Authorized') {
        setHasPermission(1)
      }
      else {
        // FIX : 安卓上选择 ask every time 会导致返回 Denied,可以继续请求
        if (res === 'Undetermined' || (res === 'Denied' && Platform.OS === 'android')) {
          const res = await permissionsTools?.requestCameraPermission()
          if (res) {
            setHasPermission(1)
            return
          }
        }
        setHasPermission(-1)
      }
    } catch (error) {
      console.log(error);

    }
  }
  const handleFlashMode = () => setFlashMode(!flashMode)
  const handleGetResult = (res: string) => {
    flagRef.current = true
    console.log(res);
    toolsManager?.impact()
    setIsSessionActive(false)
    navigation.goBack()
  }
  const handleSelectImage = async () => {
    try {
      const res = await toolsManager?.selectQRImage()
      if (res) handleGetResult(res)
    } catch (error) {
      console.log(error);

    }
  }
  const handleGetQrCode = (res: any) => {
    if (flagRef.current) return
    handleGetResult(res.nativeEvent.qrCode)
  }
  const handleClose = () => navigation.goBack()
  const handleGoToSettings = () => {
    navigation.goBack()
    permissionsTools?.openSettings()
  }
  const renderMain = () => {
    if (hasPermission === 1) {
      return <View style={style.container}>
        <QRCameraView style={{ flex: 1 }} cameraActive={isSessionActive} flashMode={flashMode} onQrResult={handleGetQrCode} />
        {isRenderSvg ? <View style={style.box}>
          <ScanBox />
          <View style={style.intersectTopLeft}><Intersect /></View>
          <View style={style.intersectTopRight}><Intersect /></View>
          <View style={style.intersectBottomLeft}><Intersect /></View>
          <View style={style.intersectBottomRight}><Intersect /></View>
          <View style={style.slideBox}>
            <Animated.View style={{
              position: 'absolute',
              bottom: -blockHeight,
              transform: [{ translateY: moveAnimation }],
            }}>
              <GroupIcon />
            </Animated.View>
          </View>
        </View> : null}
        <TouchableOpacity style={[style.circleBtn, { left: 50 }]} onPress={handleFlashMode}>
          {flashMode ? <FlashOffIcon fill={themeConfig.whiteColor} size={30} /> : <FlashOnIcon fill={themeConfig.whiteColor} size={30} />}
        </TouchableOpacity>
        <TouchableOpacity style={[style.circleBtn, { right: 50 }]} onPress={handleSelectImage}>
          <ImageIcon fill={themeConfig.whiteColor} size={24} />
        </TouchableOpacity>
        <TouchableOpacity style={style.backBtn} onPress={handleClose}>
          <CloseIcon fill={themeConfig.white50} size={48} />
        </TouchableOpacity>
      </View>
    }
    else if (hasPermission === -1) {
      return <View style={style.deniedBox}>
        <View style={style.deniedBoxAlert}>
          <BaseText style={style.deniedTitle}>Hash Wallet needs camera access to scan QR code</BaseText>
          <BaseText style={style.deniedDesc}>{`Go to settings -> Privacy -> Camera -> Hash Wallet -> Allow`}</BaseText>
          <View style={style.btnArr}>
            <TouchableOpacity style={[style.btn, style.btnCancel]} onPress={handleClose}>
              <BaseText style={style.btnText}>Cancel</BaseText>
            </TouchableOpacity>
            <TouchableOpacity style={style.btn} onPress={handleGoToSettings}>
              <BaseText fontWeight={700} style={{ ...style.btnText, color: themeConfig.titleColor }}>Go to settings</BaseText>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    }
    return <View style={{ flex: 1, backgroundColor: themeConfig.blackColor }}></View>
  }
  return <View style={{ flex: 1, backgroundColor: themeConfig.blackColor }}>
    {renderMain()}
  </View>
}
