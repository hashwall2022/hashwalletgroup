import { StackScreenProps } from "@react-navigation/stack";
import { FC, useRef, useState } from "react";
import { RootStackParamList } from "..";
import { Animated, Platform, StyleSheet, TouchableOpacity, View } from "react-native";
import { MySafeAreaView } from "../../components/mySafeAreaView";
import BaseText from "../../components/text";
import { appConfig } from "../../appConfig";
import { useGlobalConfig, useTheme, useWindowsChange } from "../../utils/hook";
import { Header } from "../../components/header";
import { SuccessIcon } from "../../components/icon/svg";
import { PassCodePage } from "../../components/passCodePage";
import { FaceIDIcon } from "../../components/icon/faceID";
import { BioIcon } from "../../components/icon/bio";

type SetLockScreenProps = StackScreenProps<RootStackParamList, 'SetLockScreen'>
export const SetLockScreen: FC<SetLockScreenProps> = ({ navigation, route }) => {
  const { width } = useWindowsChange()
  const { themeConfig } = useTheme()
  const { setGlobalPassword, setBiometric, globalConfig } = useGlobalConfig()
  const [showBio] = useState(route.params.hiddenBio ? false : (appConfig.bioType > 0 && !globalConfig.isOpenBiometric))
  const passCodeRef = useRef('')
  const animation = useRef(new Animated.Value(0)).current

  const style = StyleSheet.create({
    main: {
      backgroundColor: themeConfig.bgColor,
      flex: 1,
      width: width * (showBio ? 4 : 3),
      alignItems: 'center',
      flexDirection: 'row',
    },
    bioText: {
      fontSize: 28,
      color: themeConfig.titleColor,
    },
    descText: {
      fontSize: 16,
      color: themeConfig.descColor,
      marginTop: 15,
    },
    btn: {
      width: width - 48,
      height: 56,
      borderRadius: 12,
      backgroundColor: themeConfig.mainBgColor,
      alignItems: "center",
      justifyContent: "center",
    },
    btnText: {
      fontSize: 16,
      color: themeConfig.titleColor
    },
  })
  const pageAnimation = (index: number) => {
    return new Promise<void>((resolve) => {
      const duration = 250
      const useNativeDriver = true
      const toRightValue = index * -width
      const oneCycle = Animated.timing(animation, { toValue: toRightValue, duration, useNativeDriver })
      oneCycle.start(() => resolve())
    })
  }
  const handleSetPassCode = async (code: string) => {
    passCodeRef.current = code
    return true
  }
  const handleResetPassCode = async (code: string) => {
    if (code === passCodeRef.current) {
      try {
        await setGlobalPassword(code)
        return true
      } catch (error) {
        return false
      }
    }
    return false
  }
  const handleEnableBio = () => {
    setBiometric(true)
    pageAnimation(3)
  }
  const handleSkipBio = () => {
    pageAnimation(3)
  }
  const handlePressDone = () => {
    navigation.goBack()
  }
  let title = ''
  let icon = null
  if (appConfig.bioType === 2) {
    title = 'Face ID'
    icon = <FaceIDIcon size={80} fill={themeConfig.blackColor} />
  }
  else if (appConfig.bioType === 1) {
    title = Platform.OS === 'ios' ? 'Touch ID' : 'Biometric'
    icon = <BioIcon width={80} height={80} fill={themeConfig.blackColor} />
  }
  return <MySafeAreaView backgroundColor={themeConfig.bgColor}>
    <Header title="" hiddenLine hideStatusBar />
    <Animated.View style={[style.main, { transform: [{ translateX: animation }] }]}>
      <PassCodePage disableBio={true} title="Set Passcode" desc="Enter a 4 digit passcode" callback={handleSetPassCode} allDoneCallback={() => pageAnimation(1)} />
      <PassCodePage disableBio={true} title="Confirm Passcode" desc="Enter your passcode again" callback={handleResetPassCode} allDoneCallback={(isSuccess) => { isSuccess ? pageAnimation(2) : null }} />
      {showBio ? <View style={{ flex: 1, alignItems: 'center' }} >
        <View style={{ height: 120 }} />
        {icon}
        <BaseText fontWeight={500} style={style.descText}>Enable {title}</BaseText>
        <View style={{ flex: 1 }} />
        <View style={{ flexDirection: 'row', marginHorizontal: 20 }}>
          <TouchableOpacity style={[style.btn, { width: 'auto', flex: 1, backgroundColor: themeConfig.whiteColor, borderWidth: 1, borderColor: themeConfig.mainBgColor }]} activeOpacity={0.8} onPress={handleSkipBio}>
            <BaseText fontWeight={400} style={style.btnText}>Skip</BaseText>
          </TouchableOpacity>
          <View style={{ width: 20 }} />
          <TouchableOpacity style={[style.btn, { width: 'auto', flex: 1, }]} activeOpacity={0.8} onPress={handleEnableBio}>
            <BaseText fontWeight={400} style={style.btnText}>Enable</BaseText>
          </TouchableOpacity>
        </View>
        <View style={{ height: appConfig.safeArea.bottom > 0 ? appConfig.safeArea.bottom : 20 }} />
      </View> : null}
      <View style={{ flex: 1, alignItems: 'center' }} >
        <View style={{ height: 80 }} />
        <SuccessIcon size={120} />
        <BaseText fontWeight={500} style={{ ...style.bioText, marginTop: 20 }}>Success</BaseText>
        <BaseText style={style.descText}>Your passcode has been set</BaseText>
        <View style={{ flex: 1 }} />
        <TouchableOpacity style={style.btn} activeOpacity={0.8} onPress={handlePressDone}>
          <BaseText fontWeight={400} style={style.btnText}>Done</BaseText>
        </TouchableOpacity>
        <View style={{ height: appConfig.safeArea.bottom }} />
      </View>
    </Animated.View>
  </MySafeAreaView >
}

