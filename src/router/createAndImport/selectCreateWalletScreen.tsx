import { StackScreenProps } from "@react-navigation/stack";
import { FC, useRef } from "react";
import { RootStackParamList } from "..";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import BaseText from "../../components/text";
import { ModalContent } from "../../components/modal/modalContent";
import { useTheme, useToast, useWallet, useWindowsChange } from "../../utils/hook";
import { useIsFocused } from "@react-navigation/native";
import { walletService } from "../../service";
type SelectCreateWalletScreenProps = StackScreenProps<RootStackParamList, 'SelectCreateWalletScreen'>
export const SelectCreateWalletScreen: FC<SelectCreateWalletScreenProps> = ({ navigation, route }) => {
  const { themeConfig } = useTheme()
  const { safeArea } = useWindowsChange()
  const isFocused = useIsFocused()
  const { showToast, hideToast } = useToast()
  const { changeWallet } = useWallet()
  const loadingRef = useRef(false)
  const style = StyleSheet.create({
    container: {
      width: '100%',
      paddingTop: 20,
      paddingHorizontal: 20,
    },
    item: {
      marginBottom: 20,
      borderRadius: 10,
      backgroundColor: themeConfig.lightMaskBgColor,
      paddingVertical: 20,
      paddingHorizontal: 15,
      flexDirection: 'row',
      alignItems: 'center',
      overflow: 'hidden',
    },
    image: {
      width: 60,
      height: 60,
      borderRadius: 10,
      marginRight: 10,
    },
    itemContent: {
      flex: 1,
    },
    itemContentTitle: {
      color: themeConfig.blackColor,
      fontSize: 18,
      marginBottom: 10,
    },
    itemContentDesc: {
      color: '#b2b2b2',
    },
    newBadge: {
      position: 'absolute',
      right: -30,
      top: 10,
      paddingVertical: 5,
      paddingHorizontal: 40,
      backgroundColor: themeConfig.mainBgColor,
      transform: [{ rotate: '45deg' }],
      borderBottomWidth: 2,
      borderBottomColor: themeConfig.black10,
      opacity: 0.8,
    }
  })
  const handleBtnPress = async (type: string) => {
    if (type === 'login') {
    }
    else if (type === 'create') {
      if (loadingRef.current) return
      loadingRef.current = true
      showToast('Create', 'load', -1)
      try {
        const res = await walletService.creareWallet()
        if (res) changeWallet(res)
        navigation.reset({ index: 0, routes: [{ name: 'MainScreen' }] })
        hideToast()
      }
      catch (error) {
        showToast('failed', 'error', 2)
        return
      }
      finally {
        loadingRef.current = false
      }
    }
    else navigation.navigate('ImportScreen', {
      type: (type as any),
      createCallback: route?.params?.createCallback
    })

  }
  const _renderList = () => {
    const list = [
      // {
      //   title: 'Non-Private-Key Wallet',
      //   description: 'No need to remember the private key, just use the wallet password to manage the wallet.',
      //   image: require('../../assets/locker-dynamic-premium.png'),
      //   type: 'login',
      //   isNew: true,
      // },
      {
        title: 'Create New Wallet',
        description: 'No wallet yet? Create one now!',
        image: require('../../assets/new-folder-iso-premium.png'),
        type: 'create',
        isNew: false,
      },
      {
        title: 'Mnemonic',
        description: 'Enter 12 or 24-word Mnemonic',
        image: require('../../assets/text-dynamic-premium.png'),
        type: 'mnemonic',
        isNew: false,
      },
      {
        title: 'Private Key',
        description: 'Enter 64 or 66-character Private Key',
        image: require('../../assets/key-dynamic-color.png'),
        type: 'privateKey',
        isNew: false,
      },
    ]
    const arr = list.map((item, index) => <TouchableOpacity
      activeOpacity={0.8}
      key={index}
      onPress={() => handleBtnPress(item.type)}
      style={{ ...style.item, marginBottom: index === list.length - 1 ? 0 : 20 }}
    >
      <Image style={style.image} source={item.image} />
      <View style={style.itemContent}>
        <BaseText fontWeight='bold' style={style.itemContentTitle}>{item.title}</BaseText>
        <BaseText style={style.itemContentDesc}>{item.description}</BaseText>
      </View>
      {item.isNew && <View style={style.newBadge}>
        <BaseText fontWeight='bold' style={{ color: themeConfig.whiteColor }}>New</BaseText>
      </View>}
    </TouchableOpacity>
    )
    return arr
  }

  return <ModalContent navigation={navigation} routerKey={route.key} isFocused={isFocused}>
    <View style={style.container}>
      {_renderList()}
    </View>
    <View style={{ height: safeArea.bottom > 0 ? safeArea.bottom : 20 }} />
  </ModalContent>
}