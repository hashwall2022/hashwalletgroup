import { StackScreenProps } from "@react-navigation/stack"
import { RootStackParamList } from ".."
import { StyleSheet, TouchableHighlight, TouchableOpacity, View } from "react-native"
import BaseText from "../../components/text"
import { FC, useMemo } from "react"
import { useSleep, useStatusBar, useTheme, useWallet } from "../../utils/hook"
import { SlideHeader } from "../../components/header"
import { BackUpIcon, ClearCacheIcon, WalletIcon } from "../../components/icon/svg"
import { DismissableScrollView } from "../../components/fix/dismissableView"
import { WalletService } from "../../service/walletService"
import { walletService } from "../../service"


type WalletSettingScreenProps = StackScreenProps<RootStackParamList, 'WalletSettingScreen'>
export const WalletSettingScreen: FC<WalletSettingScreenProps> = ({ navigation, route }) => {
  const { themeConfig } = useTheme()
  const { sleep } = useSleep()
  const { wallet, changeWallet } = useWallet()
  useStatusBar('dark', '#ffffff', 'dark')
  const style = StyleSheet.create({
    main: {
      flex: 1,
      backgroundColor: themeConfig.bgColor
    },
    header: {
      height: 56,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 20,
    },
    headerTitle: {
      fontSize: 22,
      color: themeConfig.titleColor,
      flex: 1,
      marginRight: 20
    },
    headerBtn: {
      height: 36,
      paddingHorizontal: 18,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: themeConfig.descColor,
      justifyContent: 'center',
      alignItems: 'center',
    }
  })
  const sectionList = useMemo(() => {
    return [
      [
        {
          name: 'Wallet Name',
          icon: <WalletIcon size={24} fill={themeConfig.blackColor} />,
          value: wallet?.name,
          type: 'text',
          onPress: () => {
            navigation.navigate('EditTextScreen', {
              title: 'change wallet name',
              content: wallet?.name || '',
              onConfirm: async (text: string) => {
                if (wallet) {
                  wallet.name = text
                  const newWallet = await walletService.changeWallet(wallet)
                  changeWallet(newWallet)

                }
              }
            })
          }
        },
        {
          name: 'Backup',
          icon: <BackUpIcon size={24} fill={themeConfig.blackColor} />,
          value: null,
          type: 'text',
          onPress: () => {
            navigation.goBack()
            route.params.backup()
          }
        }
      ],
      [
        {
          name: 'Delete Wallet',
          icon: <ClearCacheIcon size={24} fill={themeConfig.errorColor} />,
          value: null,
          type: 'text',
          onPress: () => {
            navigation.goBack()
            route.params.deleteWallet()
          }
        }
      ],
    ]
  }, [wallet])
  const handleSwitch = () => {
    navigation.goBack()
    route.params.switchWallet()
  }
  return <View style={style.main}>
    <SlideHeader
      title=''
      mainNode={<View style={style.header}>
        <BaseText numberOfLines={1} fontWeight='semiBold' style={style.headerTitle}>Wallet Setting</BaseText>
        {/* <TouchableHighlight
          underlayColor={themeConfig.f5Color}
          style={{ borderRadius: 18 }}
          onPress={handleSwitch}>
          <View style={style.headerBtn}>
            <BaseText style={{ fontSize: 14, color: themeConfig.descColor }}>Switch wallet</BaseText>
          </View>
        </TouchableHighlight> */}
      </View>}
    />
    <DismissableScrollView style={{ flex: 1 }} >
      <View style={{ marginHorizontal: 24, paddingTop: 8 }}>
        {sectionList.map((section, pos) => {
          return <View key={pos}>
            {section.map((item, index) => {
              const isCache = item.name === 'Delete Wallet'
              const needSwitch = item.type === 'Switch'
              const fill = isCache ? themeConfig.errorColor : themeConfig.blackColor
              const fillRight = isCache ? themeConfig.errorColor : themeConfig.black30
              const fillValue = isCache ? themeConfig.errorColor : themeConfig.black50
              return <TouchableOpacity disabled={needSwitch} activeOpacity={needSwitch ? 1 : 0.3} key={index} style={{ paddingVertical: needSwitch ? 10 : 16 }} onPress={item.onPress}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  {item.icon}
                  <BaseText fontWeight='medium' style={{ marginHorizontal: 12, color: fill, fontSize: 16, flex: 1 }}>{item.name}</BaseText>
                  {item.value ? <BaseText fontWeight='medium' style={{ color: fillValue, fontSize: 16 }}>{item.value}</BaseText> : null}
                  {/* {needSwitch ? <BaseSwitch state={isTurnOn} setState={setIsTurnOn} /> : <ArrowRightIcon size={24} fill={fillRight} />} */}
                </View>
              </TouchableOpacity>
            })}
            {pos === sectionList.length - 1 ? null : <View style={{ height: 1, backgroundColor: themeConfig.black10, marginVertical: 8 }} />}
          </View>
        })}
      </View>
    </DismissableScrollView>
  </View>
}