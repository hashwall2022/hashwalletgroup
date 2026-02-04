import { StackScreenProps } from "@react-navigation/stack"
import { RootStackParamList } from ".."
import { Animated, BackHandler, Easing, TouchableHighlight, TouchableOpacity, View } from "react-native"
import BaseText from "../../components/text"
import { FC, useEffect, useRef } from "react"
import { useStatusBar, useTheme, useWindowsChange } from "../../utils/hook"
import { mixColors } from "../../utils/helper"


type AlertScreenProps = StackScreenProps<RootStackParamList, 'AlertScreen'>
export const AlertScreen: FC<AlertScreenProps> = ({ navigation, route }) => {
  useStatusBar('dark', mixColors('#ffffff', 'rgba(0,0,0,0.5)'), 'dark')
  const { themeConfig } = useTheme()
  const { width } = useWindowsChange()
  const AnimatedTime = 250
  const animated = useRef(new Animated.Value(0)).current;
  const translateY = animated.interpolate({ inputRange: [0, 1], outputRange: [120, 0] })
  const opacity = animated.interpolate({ inputRange: [0, 1], outputRange: [0, 1] })
  const closeFlag = useRef(true)
  useEffect(() => {
    Animated.timing(animated, { toValue: 1, duration: AnimatedTime, useNativeDriver: true, easing: Easing.linear }).start(() => {
      closeFlag.current = false
    })
    const backHandlerEvent = BackHandler.addEventListener('hardwareBackPress', () => {
      handleClose()
      return true
    })
    return () => {
      backHandlerEvent.remove()
    }
  }, [])
  const handleClose = (isSuccess = false) => {
    if (closeFlag.current) return
    closeFlag.current = true
    Animated.timing(animated, { toValue: 0, duration: AnimatedTime, useNativeDriver: true, easing: Easing.linear }).start(() => {
      navigation?.goBack()
      if (isSuccess) route.params.onConfirm && route.params.onConfirm()
    })
  }

  return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Animated.View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: themeConfig.black50, opacity }} />
    {route.params.canBgClose ? <TouchableOpacity style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'transparent' }} onPress={() => handleClose()} /> : null}
    <Animated.View style={{ transform: [{ translateY }] }}>
      <View style={{ width: width * 0.8, backgroundColor: themeConfig.whiteColor, borderRadius: 10, overflow: 'hidden' }}>
        <View style={{ height: 50, borderBottomWidth: 1, borderColor: themeConfig.black10, paddingHorizontal: 20, justifyContent: 'center' }}>
          <BaseText fontWeight={900} style={{ fontSize: 18, color: themeConfig.blackColor, textAlign: 'center' }}>{route.params.title}</BaseText>
        </View>
        <View style={{ padding: 20 }}>
          <BaseText style={{ fontSize: 16, color: themeConfig.blackColor }}>{route.params.content}</BaseText>
        </View>
        <View style={{ height: 50, borderTopWidth: 1, borderColor: themeConfig.black10, flexDirection: 'row' }}>
          {route.params.showCancel ? <TouchableHighlight onPress={() => handleClose()} underlayColor={themeConfig.black10} style={{ flex: 1, backgroundColor: themeConfig.whiteColor }}>
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <BaseText style={{ fontSize: 16, color: themeConfig.errorColor }}>Cancel</BaseText>
            </View>
          </TouchableHighlight> : null}
          <View style={{ width: 1, backgroundColor: themeConfig.black10 }} />
          <TouchableHighlight onPress={() => handleClose(true)} underlayColor={themeConfig.black10} style={{ flex: 1, backgroundColor: themeConfig.whiteColor }}>
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <BaseText fontWeight={500} style={{ fontSize: 16, color: themeConfig.blackColor }}>Confirm</BaseText>
            </View>
          </TouchableHighlight>
        </View>
      </View>
    </Animated.View>
  </View>
}