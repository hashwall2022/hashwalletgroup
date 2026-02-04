import { FC, useEffect, useRef, useState } from "react"
import { useGlobalConfig, useTheme, useWindowsChange } from "../../utils/hook"
import { Animated, Platform, StyleSheet, View } from "react-native"
import toolsManager from "../../utils/nativeTools"
import { appConfig } from "../../appConfig"
import { BioIcon } from "../icon/bio"
import { FaceIDIcon } from "../icon/faceID"
import { BackDelIcon } from "../icon/svg"
import { TouchableHighlight } from "react-native-gesture-handler"
import BaseText from "../text"

interface PassCodePageProps {
  title: string
  desc?: string
  callback: (passCode: string) => Promise<boolean>
  allDoneCallback?: (isSuccess: boolean) => void
  autoCheckBiometric?: boolean
  disableBio?: boolean
}
export const PassCodePage: FC<PassCodePageProps> = ({ title, desc, callback, allDoneCallback, autoCheckBiometric, disableBio }) => {
  const [password, setPassword] = useState('')
  const { themeConfig } = useTheme()
  const { globalConfig } = useGlobalConfig()
  const { safeArea, width } = useWindowsChange()
  const [isErr, setIsErr] = useState(false)
  const animations = useRef(new Array(4).fill(0).map(() => new Animated.Value(0))).current
  const errAnimation = useRef(new Animated.Value(0)).current
  const arr = new Array(4).fill(0)
  const arrkey = new Array(12).fill(0).map((item, index) => index + 1)
  const color = isErr ? themeConfig.errorColor : null
  const itemWidth = (width - 20 * 4) / 3
  const style = StyleSheet.create({
    main: {
      backgroundColor: themeConfig.bgColor,
      flex: 1,
      alignItems: 'center',
    },
    bioText: {
      fontSize: 20,
      color: themeConfig.titleColor,
      marginTop: 80
    },
    descText: {
      fontSize: 14,
      color: themeConfig.descColor,
      marginTop: 15,
      marginBottom: 30
    },
    inputItem: {
      borderRadius: 10,
      overflow: 'hidden',
      width: 15,
      height: 15,
    },
    keyBox: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
      marginHorizontal: 20
    },
    keyItemBox: {
      width: itemWidth,
      height: 64,
      justifyContent: 'center',
      alignItems: 'center',
    },
    keyItem: {
      width: 60,
      height: 60,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 30,
      backgroundColor: 'transparent'
    }
  })
  useEffect(() => {
    if (!disableBio) autoCheckBiometric && handleUseBiometric()
  }, [])

  const startAnimation = (index: number) => {
    return new Promise<void>((resolve) => {
      const duration = 150
      const useNativeDriver = true
      const toRightValue = 1
      const oneCycle = Animated.sequence([
        Animated.timing(animations[index], { toValue: toRightValue, duration, useNativeDriver }),
        Animated.timing(animations[index], { toValue: 0, duration, useNativeDriver }),
      ]);
      oneCycle.start(() => resolve())
    })
  }
  const startErrAnimation = () => {
    return new Promise<void>((resolve) => {
      const duration = 100
      const useNativeDriver = true
      const toRightValue = 15
      const oneCycle = Animated.sequence([
        Animated.timing(errAnimation, { toValue: toRightValue, duration, useNativeDriver }),
        Animated.timing(errAnimation, { toValue: 0, duration, useNativeDriver }),
      ]);
      Animated.loop(oneCycle, { iterations: 2 }).start(() => resolve())
    })
  }
  const startSuccessAnimation = () => {
    return new Promise<void>((resolve) => {
      const duration = 100
      const useNativeDriver = true
      const toRightValue = 1
      const oneCycle = Animated.parallel(animations.map(item => Animated.timing(item, { toValue: toRightValue, duration, useNativeDriver })))
      const oneCycle2 = Animated.parallel(animations.map(item => Animated.timing(item, { toValue: 0, duration, useNativeDriver })))
      oneCycle.start(() => {
        oneCycle2.start(() => resolve())
      })
    })
  }
  const impact = () => {
    try {
      if (Platform.OS === 'ios') toolsManager?.impactIOS('light')
      else toolsManager?.impactAndroid('tick')
    } catch (error) {
      console.log(error);
    }
  }
  const impactType = (type: 'success' | 'warning' | 'error') => {
    try {
      toolsManager?.impactType(type)
    } catch (error) {
      console.log(error);
    }
  }
  const handleUseBiometric = async () => {
    try {
      const res = await toolsManager?.authenticateWithBiometrics({
        title: "Unlock with biometrics",
        negativeButtonText: "Use passcode",
        requireConfirmation: false
      })
      if (res) {
        impactType('success')
        setPassword('0000')
        await startSuccessAnimation()
        allDoneCallback && allDoneCallback(true)
      }
      else {
        impactType('error')
        setIsErr(true)
        await startErrAnimation()
        setIsErr(false)
      }
    } catch (error) {
      console.log(error);

    }

  }
  const handleInput = async (text: string) => {
    if (isErr) return
    if (text === 'delete') {
      impact()
      setPassword(password.slice(0, password.length - 1))
      return
    }
    if (text === 'bio') {
      handleUseBiometric()
      return
    }
    if (password.length >= arr.length) {
      return
    }
    const newPass = password + text
    impact()
    setPassword(newPass)
    const index = newPass.length - 1
    await startAnimation(index)
    if (index === arr.length - 1) {
      const f = await callback(newPass)
      if (f) {
        impactType('success')
        await startSuccessAnimation()
      }
      else {
        impactType('error')
        setIsErr(true)
        await startErrAnimation()
        setIsErr(false)
        setPassword('')
      }
      allDoneCallback && allDoneCallback(f)
    }
  }
  const renderBtn = (props: { text: string | number }) => {
    let icon = null
    if (props.text === 'bio') {
      if (appConfig.bioType === 2) icon = <FaceIDIcon size={30} />
      else icon = <BioIcon width={30} height={30} />
    }
    if (props.text === 'delete') icon = <BackDelIcon size={30} />
    if (props.text === -1) return null
    return <TouchableHighlight
      underlayColor={themeConfig.f5Color}
      onPress={() => handleInput(props.text.toString())}
      style={style.keyItem}>
      <View>
        {!icon ? <BaseText fontWeight={700} style={{ fontSize: 22, color: themeConfig.titleColor }}>{props.text}</BaseText> : icon}
      </View>
    </TouchableHighlight >
  }
  return <View style={style.main} >
    <Animated.View style={{ alignItems: 'center', flex: 1, transform: [{ translateX: errAnimation }] }}>
      <BaseText fontWeight={500} style={style.bioText}>{title}</BaseText>
      <BaseText style={style.descText}>{desc}</BaseText>
      <View style={{ flexDirection: 'row' }}>
        {arr.map((item, index) => <Animated.View key={index} style={{
          ...style.inputItem,
          backgroundColor: color || (password.length > index ? themeConfig.mainBgColor : themeConfig.black30),
          marginLeft: index === 0 ? 0 : 30,
          transform: [{ scale: animations[index].interpolate({ inputRange: [0, 1], outputRange: [1, 1.3] }) }]
        }} />)}
      </View>
    </Animated.View>
    <View style={style.keyBox}>
      {arrkey.map((item, index) => {
        let text = item === 11 ? '0' : item
        if (item === 10) text = globalConfig.isOpenBiometric && !disableBio ? 'bio' : -1
        if (item === 12) text = 'delete'
        return <View key={index} style={[style.keyItemBox, { marginLeft: index % 3 === 0 ? 0 : 20 }]}>
          {renderBtn({ text })}
        </View>
      })}
    </View>
    <View style={{ height: safeArea.bottom }} />
  </View>
}