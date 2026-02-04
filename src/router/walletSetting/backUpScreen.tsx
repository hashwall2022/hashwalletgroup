import { StackScreenProps } from "@react-navigation/stack"
import { RootStackParamList } from ".."
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native"
import BaseText from "../../components/text"
import { FC, useState } from "react"
import { Header } from "../../components/header"
import { useStatusBar, useTheme, useWallet } from "../../utils/hook"
import { BackupBox } from "../other/backup"
import toolsManager from "../../utils/nativeTools"
import { ArrowRightIcon, ErrorIcon } from "../../components/icon/svg"
import { formatDateTime } from "../../utils/helper"


type BackUpScreenProps = StackScreenProps<RootStackParamList, 'BackUpScreen'>
export const BackUpScreen: FC<BackUpScreenProps> = ({ navigation, route }) => {
  useStatusBar('dark', '#ffffff', 'dark')
  const { themeConfig } = useTheme()
  const { wallet } = useWallet()
  const [showPrivateKey, setShowPrivateKey] = useState(route.params.mnemonic ? false : true)
  const style = StyleSheet.create({
    btn: {
      flex: 1,
      marginBottom: 20,
      marginTop: 20,
      height: 56,
      borderRadius: 12,
      alignItems: "center",
      justifyContent: "center",
      opacity: 1
    },
    btnText: {
      fontSize: 16,
      color: themeConfig.titleColor
    },
    box: {
      flexDirection: 'row',
      paddingVertical: 15,
      paddingHorizontal: 12,
      borderRadius: 12,
      alignItems: 'center', marginTop: 20,
      backgroundColor: themeConfig.f5Color,
    },
    boxText: {
      fontSize: 16,
      color: themeConfig.titleColor,
    },
    boxDesc: {
      fontSize: 14,
      marginTop: 3,
      color: themeConfig.descColor,
    }
  })
  const handlePrivateKey = () => {
    setShowPrivateKey(!showPrivateKey)
  }
  const handleTest = () => {
    navigation.navigate('TestBackUpScreen', { mnemonic: route.params.mnemonic! })
  }
  // console.log(route.params.mnemonic);
  return <View style={{ flex: 1, backgroundColor: themeConfig.bgColor }}>
    <Header title='Back up wallet' />
    <View style={{ flex: 1 }}>
      <ScrollView style={{ flex: 1, paddingHorizontal: 24, }}>
        {!showPrivateKey ? <TouchableOpacity
          onPress={handleTest}
          style={style.box}>
          <View style={{ flex: 1 }}>
            <BaseText style={style.boxText}>Recovery phrase Test</BaseText>
            <BaseText style={style.boxDesc}>last backup time: {wallet && wallet.lastBackUpTime ? formatDateTime(wallet.lastBackUpTime!) : '--'}</BaseText>
          </View>
          <ArrowRightIcon size={16} fill={themeConfig.titleColor} />
        </TouchableOpacity> : null}
        <BackupBox
          mnemonic={route.params.mnemonic || ''}
          privateKey={route.params.privateKey!}
          showPrivateKey={showPrivateKey}
          handleCopy={() => {
            toolsManager?.copyText(!showPrivateKey ? route.params.mnemonic! : route.params.privateKey!)
            navigation.navigate('AlertScreen', {
              title: 'Copy Success',
              content: `The ${!showPrivateKey ? 'mnemonic' : 'private key'} has been copied to the clipboard, please keep it safe.`,
              showCancel: false,
              onConfirm: async () => {
              }
            })
          }}
        />
      </ScrollView>
      {/* {route.params.mnemonic ? <View style={{ flexDirection: 'row', marginHorizontal: 24 }}>
        <TouchableOpacity style={[style.btn, { backgroundColor: themeConfig.mainBgColor }]} onPress={handlePrivateKey}>
          <BaseText fontWeight={500} style={style.btnText}>{!showPrivateKey ? 'Show private key' : 'Show mnemonic'}</BaseText>
        </TouchableOpacity>
      </View> : null} */}

    </View>
  </View>
}
