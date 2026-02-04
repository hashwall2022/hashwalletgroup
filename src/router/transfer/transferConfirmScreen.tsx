
import { RootStackParamList } from ".."
import { StyleSheet, TouchableOpacity, View } from "react-native"
import BaseText from "../../components/text"
import { FC, useState } from "react"
import { useSleep, useTheme } from "../../utils/hook"
import { SlideHeader } from "../../components/header"
import { SearchListView } from "../../components/searchList"
import { StackScreenProps } from "@react-navigation/stack"
import { DismissableScrollView } from "../../components/fix/dismissableView"

type TransferConfirmScreenProps = StackScreenProps<RootStackParamList, 'TransferConfirmScreen'>
export const TransferConfirmScreen: FC<TransferConfirmScreenProps> = ({ navigation, route }) => {
  const { themeConfig } = useTheme()
  const { sleep } = useSleep()
  const { from, to, amount, gas, data } = route.params
  const style = StyleSheet.create({
    title: {
      fontSize: 32,
      color: themeConfig.blackColor,
      textAlign: 'center',
    },
    symbol: {
      fontSize: 16,
      color: themeConfig.black50,
    },
    btn: {
      marginBottom: 30,
      marginTop: 40,
      height: 56,
      borderRadius: 12,
      backgroundColor: themeConfig.mainBgColor,
      alignItems: "center",
      justifyContent: "center",
      opacity: 1
    },
    btnText: {
      fontSize: 16,
      color: themeConfig.titleColor
    },
    box: {
      marginHorizontal: 24,
      marginTop: 24,
      borderTopColor: themeConfig.black10,
      borderTopWidth: 1,
      // backgroundColor: "#ff00ff",
    },
    boxItem: {
      marginTop: 16,
      flexDirection: 'row',
    },
    boxItemLeft: {
      fontSize: 14,
      color: themeConfig.black50,
      marginRight: 30,
      minWidth: 50,
      // backgroundColor: "#ff00ff"
    },
    boxItemRight: {
      textAlign: 'right',
      flex: 1,
      color: themeConfig.blackColor
    }
  })
  const handlePress = () => {
    // navigation.navigate('', {
    //   callback: async (isSuccess: boolean) => {
    //     await sleep(250)
    //     navigation.reset({
    //       index: 0,
    //       routes: [
    //         {
    //           name: 'MainScreen',
    //         },
    //         {
    //           name: 'HistoryDetailScreen', params: {
    //             transaction:
    //             {
    //               type: 'Send',
    //               address: '0x8cE60Fc0158dB2F9AB93359FCcb590d566BACcf7',
    //               amount: '0.0001',
    //               chainCode: 'ETH',
    //               cionCode: 'ETH',
    //               time: 1630000000000,
    //               status: 1 //'success'
    //             }
    //           }
    //         }]
    //     })
    //   }
    // })
  }
  return <View style={{ flex: 1, backgroundColor: themeConfig.bgColor }}>
    <SlideHeader title='Transfer' hiddenLine />
    <DismissableScrollView>
      <BaseText fontWeight={900} style={style.title}>{amount}<BaseText fontWeight={600} style={style.symbol}> USDT</BaseText></BaseText>
      <View style={style.box}>
        <View style={style.boxItem}>
          <BaseText fontWeight={400} style={style.boxItemLeft}>From</BaseText>
          <BaseText numberOfLines={4} fontWeight={400} style={style.boxItemRight}>{from}</BaseText>
        </View>
        <View style={style.boxItem}>
          <BaseText fontWeight={400} style={style.boxItemLeft}>To</BaseText>
          <BaseText numberOfLines={4} fontWeight={400} style={style.boxItemRight}>{to}</BaseText>
        </View>
        <View style={style.boxItem}>
          <BaseText fontWeight={400} style={style.boxItemLeft}>Fee</BaseText>
          <BaseText numberOfLines={4} fontWeight={600} style={style.boxItemRight}>{gas} ETH</BaseText>
        </View>
        <View style={style.boxItem}>
          <BaseText fontWeight={400} style={style.boxItemLeft}>Data</BaseText>
        </View>
        <View style={{
          padding: 12,
          borderRadius: 8,
          marginTop: 8,
          backgroundColor: themeConfig.f5Color,
        }}>
          <BaseText numberOfLines={100} fontWeight={400} style={{ fontSize: 14, color: themeConfig.black50, }}>{data}</BaseText>
        </View>
        <BaseText fontWeight={400} style={{ fontSize: 14, color: themeConfig.black30, marginTop: 16 }}>Note: The transaction fee is an estimate. The actual fee may vary.</BaseText>
        <TouchableOpacity style={style.btn} activeOpacity={0.8} onPress={handlePress}>
          <BaseText fontWeight={400} style={style.btnText}>Continue</BaseText>
        </TouchableOpacity>
      </View>

    </DismissableScrollView>

  </View>
}