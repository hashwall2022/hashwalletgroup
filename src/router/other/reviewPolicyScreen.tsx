import { StackScreenProps } from "@react-navigation/stack"
import { RootStackParamList } from ".."
import { DeviceEventEmitter, StyleSheet, TouchableOpacity, View } from "react-native"
import BaseText from "../../components/text"
import { FC } from "react"
import { ModalContent } from "../../components/modal/modalContent"
import { useGlobalConfig, useTheme, useWindowsChange } from "../../utils/hook"
import { SlideHeader } from "../../components/header"
import { AppURLs } from "../../appConfig"
import { useIsFocused } from "@react-navigation/native"


type ReviewPolicyScreenProps = StackScreenProps<RootStackParamList, 'ReviewPolicyScreen'>
export const ReviewPolicyScreen: FC<ReviewPolicyScreenProps> = ({ navigation, route }) => {
  const { themeConfig } = useTheme()
  const { safeArea } = useWindowsChange()
  const { agreePolicy } = useGlobalConfig()
  const isFocused = useIsFocused()
  const style = StyleSheet.create({
    container: {
      width: '100%',
      paddingTop: 20,
      paddingHorizontal: 20,
    },
    btn: {
      // marginBottom: 30,
      marginTop: 40,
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
  const handleWebview = (url: string, title: string) => navigation.navigate('WebViewScreen', { url, title })
  const handleAgree = async () => { 
    agreePolicy()
    DeviceEventEmitter.emit('closeModal', { 
      routerKey: route.key ,
      callback: () => navigation.navigate('SelectCreateWalletScreen')
    })
  }
  return <ModalContent navigation={navigation} routerKey={route.key} hideHeader isFocused={isFocused}>
    <SlideHeader title='Review' />
    <View style={style.container}>
      <BaseText style={{ color: themeConfig.titleColor, fontSize: 16, lineHeight: 24 }}>
        Please review Hash Wallet's
        <BaseText onPress={() => handleWebview(AppURLs.privacyPolicy, 'Privacy Policy')} fontWeight={700} style={{ textDecorationLine: 'underline' }}> Privacy Policy</BaseText> and
        <BaseText onPress={() => handleWebview(AppURLs.termsOfService, 'Terms of Service')} fontWeight={700} style={{ textDecorationLine: 'underline' }}> Terms of Service</BaseText>.
      </BaseText>
      <BaseText style={{ color: themeConfig.titleColor, fontSize: 16, lineHeight: 24, marginTop: 5 }}>
        By clicking "Accept", you agree to the terms and conditions set forth in these documents.
      </BaseText>
      <TouchableOpacity style={style.btn} onPress={handleAgree}>
        <BaseText fontWeight={400} style={style.btnText}>Accept</BaseText>
      </TouchableOpacity>
    </View>
    <View style={{ height: safeArea.bottom > 0 ? safeArea.bottom : 20 }} />
  </ModalContent>
}