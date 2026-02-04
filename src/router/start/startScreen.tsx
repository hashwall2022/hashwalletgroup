import { StackScreenProps } from "@react-navigation/stack";
import { FC, useEffect, useRef, useState } from "react";
import { RootStackParamList } from "..";
import { Animated, Image, LayoutChangeEvent, StyleSheet, TouchableOpacity, View } from "react-native";
import { MySafeAreaView } from "../../components/mySafeAreaView";
import { useGlobalConfig, useSleep, useStatusBar, useTheme, useWindowsChange } from "../../utils/hook";
import BaseText from "../../components/text";
import toolsManager from "../../utils/nativeTools";

type StartScreenProps = StackScreenProps<RootStackParamList, 'StartScreen'>

export const StartScreen: FC<StartScreenProps> = ({ navigation }) => {
  useStatusBar('dark', '#ffffff', 'dark')
  const { globalConfig } = useGlobalConfig()
  const [frame, setFrame] = useState({ width: 0, height: 0 })
  const position = useRef(new Animated.ValueXY({ x: 0, y: 300 })).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const { themeConfig } = useTheme()
  const { safeArea } = useWindowsChange()
  const style = StyleSheet.create({
    mainBg: {
      backgroundColor: themeConfig.bgColor,
      flex: 1
    },
    logo: {
      marginLeft: 20,
      marginTop: 13
    },
    mainBox: {
      marginTop: 30,
      alignItems: 'center',
      flex: 1,
    },
    title: {
      fontSize: 28,
      textAlign: 'center',
      color: themeConfig.titleColor,
      marginHorizontal: 30,
    },
    desc: {
      fontSize: 16,
      textAlign: 'center',
      color: themeConfig.descColor,
      marginHorizontal: 30,
      marginTop: 16,
    },
    btn: {
      marginBottom: 30 + safeArea.bottom,
      marginHorizontal: 44,
      marginTop: 40,
      height: 56,
      borderRadius: 12,
      backgroundColor: themeConfig.mainBgColor,
      alignItems: "center",
      justifyContent: "center"
    },
    btnText: {
      fontSize: 16,
      color: themeConfig.titleColor
    }
  })
  const handleOnLayout = (e: LayoutChangeEvent) => {
    const { height } = e.nativeEvent.layout
    setFrame({ height, width: height * 228 / 350 })
  }
  useEffect(() => {
    Animated.parallel([
      Animated.spring(position, {
        toValue: { x: 0, y: 0 },
        useNativeDriver: true
      }),
      Animated.spring(opacity, {
        toValue: 1,
        useNativeDriver: true
      })
    ],).start()
  }, [])
  const handlePress = async () => {
    if (globalConfig.isAgreePrivacyPolicy) navigation.navigate('SelectCreateWalletScreen', {})
    else navigation.navigate('ReviewPolicyScreen')
  }
  return <MySafeAreaView backgroundColor={style.mainBg.backgroundColor}>
    <Animated.View style={[style.mainBg, { transform: position.getTranslateTransform(), opacity }]}>
      <Image source={require('../../assets/logo.png')} style={style.logo} />
      <View style={style.mainBox}>
      </View>
      <View>
        <BaseText fontWeight={700} style={style.title}>Manage Your Web3</BaseText>
        <BaseText fontWeight={700} style={style.title}>Wallet with Ease</BaseText>
        <BaseText fontWeight={300} style={style.desc}>Born for payment</BaseText>
        <BaseText fontWeight={300} style={style.desc}>Faster and Safer</BaseText>
      </View>
      <TouchableOpacity style={style.btn} activeOpacity={0.8} onPress={handlePress}>
        <BaseText fontWeight={400} style={style.btnText}>Continue</BaseText>
      </TouchableOpacity>
    </Animated.View>
  </MySafeAreaView>
}

const MainBox = ()=>{
  
}