
import { View, Animated, StyleSheet, Easing, ActivityIndicator } from 'react-native'
import React, { FC, useEffect } from 'react'
import BaseText from '../text'
import { useTheme, useToast } from '../../utils/hook'
import { ErrorIcon, SuccessIcon } from '../icon/svg'


interface ToastProps {
}
const AnimatedTime = 150
const Toast: FC<ToastProps> = () => {
  const { themeConfig } = useTheme()
  const style = StyleSheet.create({
    box: {
      position: 'absolute',
      width: 160,
      height: 160,
      left: '50%',
      top: '50%',
      marginLeft: -80,
      marginTop: -80,
      borderRadius: 10,
      backgroundColor: themeConfig.black70,
      alignItems: 'center',
      justifyContent: 'center'
    },
    content: {
      marginTop: 5,
      fontSize: 16,
      textAlign: 'center',
      color: themeConfig.whiteColor
    }
  })
  const { toastState, setToast } = useToast()
  const [animated] = React.useState(new Animated.Value(0))

  useEffect(() => {
    if (toastState.state === 1) {
      Animated.timing(animated, { toValue: 1, duration: AnimatedTime, useNativeDriver: true, easing: Easing.linear }).start()
    }
    if (toastState.state === 2) {
      Animated.timing(animated, { toValue: 1, duration: AnimatedTime, useNativeDriver: true, easing: Easing.linear }).start(() => {
        setToast({ content: '', state: 0, type: null })
      })
    }
  }, [toastState])
  const getIcon = () => {
    switch (toastState.type) {
      case 'error':
        return <ErrorIcon size={60} fill={themeConfig.errorColor} />
      case 'success':
        return <SuccessIcon size={60} fill={themeConfig.successColor} />
      case 'load':
        return <View style={{ width: 60, height: 60, alignItems: 'center', justifyContent: 'center' }}><ActivityIndicator
          color={themeConfig.whiteColor}
          size="large" /></View>
      default:
        return null
    }
  }
  return (
    <View style={{
      position: 'absolute',
      width: '100%',
      height: '100%',
      zIndex: 999,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'transparent',

    }}>
      <Animated.View style={[style.box, { opacity: animated }]}>
        {getIcon()}
        <BaseText style={style.content}>{toastState.content}</BaseText>
      </Animated.View>
    </View>
  )
}

export default Toast