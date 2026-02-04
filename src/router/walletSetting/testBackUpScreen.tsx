import { StackScreenProps } from "@react-navigation/stack"
import { RootStackParamList } from ".."
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native"
import { FC, useRef, useState } from "react"
import { Header } from "../../components/header"
import { useStatusBar, useTheme, useWallet } from "../../utils/hook"
import { ConfirmBackup } from "../other/backup"
import BaseText from "../../components/text"
import { ErrorIcon, SuccessIcon } from "../../components/icon/svg"
import { walletService } from "../../service"


type TestBackUpScreenProps = StackScreenProps<RootStackParamList, 'TestBackUpScreen'>
export const TestBackUpScreen: FC<TestBackUpScreenProps> = ({ navigation, route }) => {
  useStatusBar('dark', '#ffffff', 'dark')
  const { themeConfig } = useTheme()
  const [ts, setTs] = useState(0)
  const { wallet, changeWallet } = useWallet()
  const [state, setSate] = useState(0) // 0 = not started, 1 = success, -1 = failed
  const startTimeRef = useRef<number>(new Date().getTime())
  const reset = useRef<() => void>(() => { })
  const style = StyleSheet.create({
    btn: {
      // flex: 1,
      marginBottom: 20,
      marginTop: 20,
      marginHorizontal: 24,
      height: 56,
      borderRadius: 12,
      alignItems: "center",
      justifyContent: "center",
      opacity: 1
    },
    btnText: {
      fontSize: 16,
      color: themeConfig.whiteColor
    },
    box: {
      flexDirection: 'row',
      paddingVertical: 12,
      paddingHorizontal: 12,
      borderRadius: 12,
      alignItems: 'center', marginTop: 20,
      backgroundColor: themeConfig.f5Color,
    },
    boxText: {
      fontSize: 16,
      color: themeConfig.whiteColor,
      flex: 1,
      marginLeft: 5
    }
  })
  const renderMain = () => {
    if (state === 0) {
      return null
    }
    else if (state === 1) {
      const useTime = ts / 1000
      return <View
        style={[style.box, { backgroundColor: themeConfig.successColor }]}>
        <SuccessIcon size={22} fill={themeConfig.whiteColor} />
        <BaseText style={style.boxText}>Test success, use time {useTime}s</BaseText>
      </View>
    }
    else {
      return <View
        style={[style.box, { backgroundColor: themeConfig.errorColor }]}>
        <ErrorIcon size={22} fill={themeConfig.whiteColor} />
        <BaseText style={style.boxText}>Test failed</BaseText>
      </View>
    }
  }
  const handleBackCall = (flag: boolean) => {
    const endTime = new Date().getTime()
    const time = endTime - startTimeRef.current
    setTs(time)
    setSate(flag ? 1 : -1)
    if (flag) logLastBackUpTime(endTime)
  }
  const logLastBackUpTime = async (endTime: number) => {
    if (wallet) {
      wallet.lastBackUpTime = `${endTime}`
      const newWallet = await walletService.changeWallet(wallet)
      changeWallet(newWallet)
    }
  }
  const handleBtn = () => {
    if (state === 1) {
      navigation.goBack()
    }
    else {
      setSate(0)
      setTs(0)
      reset.current()
      startTimeRef.current = new Date().getTime()
    }
  }
  return <View style={{ flex: 1, backgroundColor: themeConfig.bgColor }}>
    <Header title='Recovery phrase Test' />
    <View style={{ flex: 1 }}>
      <ScrollView style={{ flex: 1, paddingHorizontal: 24, }}>
        {renderMain()}
        <ConfirmBackup resetRef={(b) => reset.current = b} disable={state !== 0} mnemonic={route.params.mnemonic} callback={handleBackCall} />
      </ScrollView>
      {state === 0 ? null : <TouchableOpacity style={[style.btn, { backgroundColor: state === 1 ? themeConfig.successColor : themeConfig.errorColor }]} onPress={handleBtn}>
        <BaseText fontWeight={500} style={style.btnText}>{state === 1 ? 'Back' : 'Try again'}</BaseText>
      </TouchableOpacity>}
    </View>
  </View>
}
