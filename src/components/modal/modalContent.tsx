import { FC, useEffect, useRef } from "react";
import { Animated, BackHandler, DeviceEventEmitter, Easing, StyleSheet, TouchableOpacity, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { useTheme, useWindowsChange } from "../../utils/hook";

interface ModalContentProps extends React.PropsWithChildren<{}> {
  routerKey: string
  navigation: any
  hideHeader?: boolean
  isFocused: boolean
}

export const ModalContent: FC<ModalContentProps> = ({ children, routerKey, navigation, hideHeader, isFocused }) => {
  const { height } = useWindowsChange()
  const { themeConfig } = useTheme()
  const startY = useRef(0)
  const currentY = useRef(0)
  const timeRef = useRef(0)
  const frameHeightRef = useRef(0)
  const animated = useRef(new Animated.Value(0)).current;
  const translateY = animated.interpolate({ inputRange: [0, 1], outputRange: [height, 0] })
  const opacity = animated.interpolate({ inputRange: [0, 1], outputRange: [0, 1] })
  const closeFlag = useRef(true)
  const AnimatedTime = 250
  useEffect(() => {
    const backHandlerEvent = BackHandler.addEventListener('hardwareBackPress', () => {
      if(!isFocused) return false
      handleClose()
      return true
    })
    return () => {
      backHandlerEvent.remove()
    }
  }, [isFocused])
  useEffect(() => {
    Animated.timing(animated, { toValue: 1, duration: AnimatedTime, useNativeDriver: true, easing: Easing.linear }).start(() => {
      closeFlag.current = false
    })
    const closeEvent = DeviceEventEmitter.addListener('closeModal', (data) => {
      if (data.routerKey === routerKey) {
        handleClose(data.callback)
      }
    })

    return () => {
      closeEvent.remove()

    }
  }, [])
  const style = StyleSheet.create({
    bg: {
      backgroundColor: themeConfig.maskBgColor,
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
    },
    main: {
      backgroundColor: themeConfig.bgColor,
      borderTopRightRadius: 20,
      borderTopLeftRadius: 20,
      overflow: 'hidden',
    },
    header: {
      height: 20,
      justifyContent: 'center',
      alignItems: 'center',
    },
    headerLine: {
      height: 4,
      borderRadius: 2,
      width: 44,
      backgroundColor: themeConfig.black30,
    },
  })
  const handleClose = (cb?: () => void) => {
    if (closeFlag.current) return
    closeFlag.current = true
    Animated.timing(animated, { toValue: 0, duration: AnimatedTime, useNativeDriver: true, easing: Easing.linear }).start(() => {
      navigation?.goBack()
      cb && cb()
    })
  }
  const dragGesture = Gesture.Pan()
    .runOnJS(true)
    .onStart((e) => {
      startY.current = e.translationY
      currentY.current = 0
      timeRef.current = Date.now()
    })
    .onUpdate((e) => {
      const dist = e.translationY - startY.current
      currentY.current = dist
      if (dist < 0) return
      animated.setValue((height - dist) / height)
    })
    .onEnd(() => {
      const time = Date.now() - timeRef.current
      if (currentY.current / time > 1 || currentY.current > Math.abs(frameHeightRef.current * 0.7 * 0.3)) {
        handleClose()
      }
      else {
        Animated.timing(animated, { toValue: 1, duration: AnimatedTime, useNativeDriver: true, easing: Easing.linear }).start()
      }
    })
  return <GestureDetector gesture={dragGesture}>
    <View style={{ flex: 1 }}>
      <Animated.View style={{ ...style.bg, opacity: opacity }}>
        <TouchableOpacity style={{ flex: 1 }} activeOpacity={1}></TouchableOpacity>
      </Animated.View>
      <TouchableOpacity onPress={() => handleClose()} style={{ flex: 1 }}></TouchableOpacity>
      <Animated.View style={{ transform: [{ translateY }] }}>
        <View style={style.main} onLayout={(e) => frameHeightRef.current = e.nativeEvent.layout.height}>
          {hideHeader ? null : <View style={style.header}>
            <View style={style.headerLine}></View>
          </View>}
          {children}
        </View>
      </Animated.View>
    </View>
  </GestureDetector>
}