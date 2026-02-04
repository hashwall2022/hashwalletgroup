import { StackScreenProps } from "@react-navigation/stack"
import { RootStackParamList } from ".."
import { Image, Share, StyleSheet, TouchableOpacity, View } from "react-native"
import BaseText from "../../components/text"
import { FC, useMemo } from "react"
import { useStatusBar, useTheme, useToast, useWallet, useWindowsChange } from "../../utils/hook"
import { MySafeAreaView } from "../../components/mySafeAreaView"
import { Header } from "../../components/header"
import { CopyIcon, ShareIcon } from "../../components/icon/svg"
import QRCode from "react-native-qrcode-svg"
import toolsManager from "../../utils/nativeTools"
type ReceiveScreenProps = StackScreenProps<RootStackParamList, 'ReceiveScreen'>
export const ReceiveScreen: FC<ReceiveScreenProps> = ({ route }) => {
  const { themeConfig } = useTheme()
  const { width } = useWindowsChange()
  // const { wallet } = useWallet()
  const { showToast } = useToast()
  const { type, address, icon } = route.params
  useStatusBar('dark', '#ffffff', 'dark')
  // const address = useMemo(() => {
  //   if (type === 'btc') return wallet?.btcAddress
  //   else if (type === 'sol') return wallet?.solAddress
  //   else if (type === 'tron') return wallet?.tronAddress
  //   return wallet?.address
  // }, [wallet])

  const QRWidth = width - (90 * 2)
  const style = StyleSheet.create({
    container: {
      borderRadius: 12,
      marginHorizontal: 20,
      marginTop: 16,
      // backgroundColor: 
      borderWidth: 1,
      borderColor: themeConfig.black20
    },
    logoImg: {
      // justifyContent: 'center',
      // alignItems: 'center',
      marginLeft: 20,
      marginTop: 20,
    },
    qrCode: {
      marginTop: 20,
      marginBottom: 20,
      width: QRWidth,
      height: QRWidth,
      alignSelf: 'center',
      // marginHorizontal: 70,
      backgroundColor: 'black',
    },
    btnArr: {
      marginBottom: 12,
      height: 70,
      marginHorizontal: 12,
      borderRadius: 8,
      backgroundColor: themeConfig.f5Color,
      flexDirection: 'row',
    },
    btn: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    btnText: {
      color: themeConfig.titleColor,
      fontSize: 12,
      marginTop: 4,
    },
    addressTitleBox: {
      marginTop: 4,
      marginBottom: 4,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    addressTitle: {
      color: themeConfig.titleColor,
      fontSize: 16,
      textAlign: 'center',
    },
    address: {
      marginHorizontal: 20,
      color: themeConfig.descColor,
      fontSize: 16,
      textAlign: 'center',
      marginBottom: 20
    }
  })
  const handleCopy = async () => {
    try {
      toolsManager?.copyText(address || '')
      showToast('Copy Success', 'success', 2)
    } catch (error) {
      showToast('Copy Failed', 'error', 2)
    }
  }
  const handleShare = async () => {
    Share.share({message: address || ''})
  }
  return <MySafeAreaView backgroundColor={themeConfig.bgColor}>
    <Header title='Receive' hideStatusBar />
    <View style={style.container}>
      <View style={style.logoImg}>
        <Image source={require('../../assets/logo.png')} />
      </View>
      <View style={{
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 20,
      }}>
        {icon ? <Image source={{ uri: icon }} style={{ width: 60, height: 60 }} /> : null}
      </View>
      <View style={style.qrCode}>
        <QRCode size={QRWidth} value={address} />
      </View>
      <View style={style.addressTitleBox}>
        <BaseText fontWeight='medium' style={style.addressTitle}>{type + " Wallet Address"}</BaseText>
      </View>
      <BaseText style={style.address}>{address}</BaseText>
      <View style={style.btnArr}>
        <TouchableOpacity style={style.btn} onPress={handleCopy}>
          <CopyIcon size={24} fill={themeConfig.titleColor} />
          <BaseText style={style.btnText}>Copy</BaseText>
        </TouchableOpacity>
        <TouchableOpacity style={style.btn} onPress={handleShare}>
          <ShareIcon size={24} fill={themeConfig.titleColor} />
          <BaseText style={style.btnText}>Share</BaseText>
        </TouchableOpacity>
      </View>
    </View>
  </MySafeAreaView>
}