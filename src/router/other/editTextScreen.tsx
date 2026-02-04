import { StackScreenProps } from "@react-navigation/stack"
import { RootStackParamList } from ".."
import { Animated, BackHandler, Easing, StyleSheet, TouchableHighlight, TouchableOpacity, View } from "react-native"
import BaseText from "../../components/text"
import { FC, useEffect, useRef, useState } from "react"
import { useKeyboard, useStatusBar, useTheme, useWindowsChange } from "../../utils/hook"
import { mixColors } from "../../utils/helper"
import { MyTextInput } from "../../components/textInput"


type EditTextScreenProps = StackScreenProps<RootStackParamList, 'EditTextScreen'>
export const EditTextScreen: FC<EditTextScreenProps> = ({ navigation, route }) => {
  // useStatusBar('dark', mixColors('#ffffff', 'rgba(0,0,0,0.5)'), 'dark')
  useStatusBar('dark', '#ffffff', 'dark')
  const { themeConfig } = useTheme()
  const { width } = useWindowsChange()
  const [btnWidth, setBtnWidth] = useState(0)
  const AnimatedTime = 250
  const [text, setText] = useState(route.params.content || '')
  const animated = useRef(new Animated.Value(0)).current;
  const translateY = animated.interpolate({ inputRange: [0, 1], outputRange: [120, 0] })
  const opacity = animated.interpolate({ inputRange: [0, 1], outputRange: [0, 1] })
  const closeFlag = useRef(true)
  const { keyboardHeight } = useKeyboard()
  const btnLeftWidthRef = useRef(0)
  const btnRightWidthRef = useRef(0)
  const canSubmit = text.length && text !== route.params.content
  const style = StyleSheet.create({
    itemInputText: {
      flex: 1,
      height: 56,
      fontSize: 16,
      paddingHorizontal: 16,
      color: themeConfig.titleColor,
    },
    itemInputTextMultiline: {
      flex: 1,
      height: 120,
      fontSize: 16,
      paddingHorizontal: 16,
      color: themeConfig.titleColor,
      textAlignVertical: 'top'
    },
    btn: {
      height: 50,
      paddingHorizontal: 20,
      justifyContent: 'center',
      alignItems: 'center',
      ...(btnWidth === 0 ? {} : { width: btnWidth })
    },
    btnText: {
      fontSize: 16,
      color: themeConfig.titleColor,
      textAlign: 'center'
    },
    title: {
      fontSize: 18,
      color: themeConfig.titleColor,
      textAlign: 'center',
      flex: 1
    },
    box: {
      width: width, backgroundColor: themeConfig.whiteColor, borderTopLeftRadius: 10, borderTopRightRadius: 10, overflow: 'hidden'
    },
    header: {
      height: 50, borderBottomWidth: 1, borderColor: themeConfig.black10, justifyContent: 'center', flexDirection: 'row', alignItems: 'center'
    }
  })
  useEffect(() => {
    if (btnLeftWidthRef.current && btnRightWidthRef.current) {
      setBtnWidth(btnLeftWidthRef.current > btnRightWidthRef.current ? btnLeftWidthRef.current : btnRightWidthRef.current)
    }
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
      if (isSuccess) route.params.onConfirm && route.params.onConfirm(text)
    })
  }
  const handlePress = () => { 
    if (!canSubmit) return
    handleClose(true)
  }
  return <View style={{ flex: 1, alignItems: 'center' }}>
    <Animated.View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: themeConfig.black50, opacity }} />
    <TouchableOpacity style={{ flex: 1, width, backgroundColor: 'transparent' }} onPress={() => handleClose()} />
    <Animated.View style={{ transform: [{ translateY }] }}>
      <View style={style.box}>
        <View style={style.header}>
          <TouchableOpacity onLayout={(e) => btnLeftWidthRef.current = e.nativeEvent.layout.width} onPress={() => handleClose()} style={style.btn}>
            <BaseText fontWeight={500} style={{ ...style.btnText, color: themeConfig.errorColor }}>Cancel</BaseText>
          </TouchableOpacity>
          <BaseText fontWeight={700} style={style.title}>{route.params.title}</BaseText>
          <TouchableOpacity
            activeOpacity={canSubmit ? 0.6 : 0.3}
            onLayout={(e) => btnRightWidthRef.current = e.nativeEvent.layout.width}
            onPress={handlePress} style={{
              ...style.btn,
              opacity: canSubmit ? 1 : 0.3
            }}>
            <BaseText fontWeight={500} style={{ ...style.btnText }}>Save</BaseText>
          </TouchableOpacity>
        </View>
        <View style={{ padding: 20 }}>
          <MyTextInput
            autoFocus={true}
            returnKeyType="next"
            onSubmitEditing={handlePress}
            selectionColor={themeConfig.mainBgColor}
            textContentType="newPassword"
            style={route.params.isMultiline ? style.itemInputTextMultiline : style.itemInputText}
            multiline={route.params.isMultiline || false}
            value={text}
            placeholder={''}
            onChangeText={setText}
          />
        </View>
      </View>
    </Animated.View>
    <View style={{ height: keyboardHeight }} />
  </View>
}