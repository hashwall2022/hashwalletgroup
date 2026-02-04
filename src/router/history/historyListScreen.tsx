import { StackScreenProps } from "@react-navigation/stack"
import { RootStackParamList } from ".."
import { FlatList, TouchableHighlight, View } from "react-native"
import BaseText from "../../components/text"
import { FC } from "react"
import { MySafeAreaView } from "../../components/mySafeAreaView"
import { useTheme, useWindowsChange } from "../../utils/hook"
import { Header } from "../../components/header"
import { NullView } from "../../components/null"
import { formatDateTime } from "../../utils/helper"
import { Icon } from "./icon"

export interface Transaction {
  type: 'Send' | 'Receive'
  address: string
  amount: string
  chainCode: string
  cionCode: string
  time: number
  status: 1 | 0 | -1
  fee?: string
  txHash?: string
}
type HistoryListScreenProps = StackScreenProps<RootStackParamList, 'HistoryListScreen'>
export const HistoryListScreen: FC<HistoryListScreenProps> = ({ navigation, route }) => {
  const { themeConfig } = useTheme()
  const { safeArea } = useWindowsChange()
  const data: Transaction[] = [
    {
      type: 'Send',
      address: '0x8cE60Fc0158dB2F9AB93359FCcb590d566BACcf7',
      amount: '0.0001',
      chainCode: 'ETH',
      cionCode: 'ETH',
      time: 1630000000000,
      status: 1 //'success'
    },
    {
      type: 'Receive',
      address: '0x8cE60Fc0158dB2F9AB93359FCcb590d566BACcf7',
      amount: '0.0001',
      chainCode: 'ETH',
      cionCode: 'USDT',
      time: 1630000000000,
      status: 0 // 'pending'
    },
    {
      type: 'Send',
      address: '0x8cE60Fc0158dB2F9AB93359FCcb590d566BACcf7',
      amount: '0.0001',
      chainCode: 'ETH',
      cionCode: 'USDT',
      time: 1630000000000,
      status: -1 // 'fail'
    },
  ]
  return <MySafeAreaView backgroundColor={themeConfig.bgColor}>
    <Header title='History' hideStatusBar />
    {/* <NullView containerStyle={{ marginTop: 100 }} /> */}
    <FlatList
      data={data}
      keyExtractor={(item, index) => index.toString()}
      ListHeaderComponent={() => <View style={{ height: 8 }} />}
      ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: themeConfig.black10, marginHorizontal: 24 }} />}
      ListFooterComponent={() => <View style={{ height: safeArea.bottom }} />}
      renderItem={({ item }) => {
        const isTransfer = item.type === 'Send'
        const time = formatDateTime(item.time)
        const statusColor = item.status === 1 ? themeConfig.successColor : item.status === 0 ? themeConfig.pendingColor : themeConfig.errorColor
        const statusCodeToText = item.status === 1 ? 'Success' : item.status === 0 ? 'Pending' : 'Fail'
        return <TouchableHighlight underlayColor={themeConfig.black10} onPress={() => navigation.navigate('HistoryDetailScreen', { transaction: item })}>
          <View style={{ flexDirection: 'row', paddingVertical: 8, marginHorizontal: 24, marginTop: 8 }}>
            <Icon isTransfer={isTransfer} size={40} iconSize={20} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <BaseText fontWeight={600} style={{ color: themeConfig.titleColor, fontSize: 16 }}>{item.type}</BaseText>
                <BaseText fontWeight={600} style={{ color: themeConfig.titleColor, fontSize: 16, textAlign: 'right' }}>{item.amount} {item.cionCode}</BaseText>
              </View>
              <BaseText fontWeight={400} style={{ color: themeConfig.black50, fontSize: 13, marginTop: 5 }}>{item.address}</BaseText>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 5 }}>
                <BaseText style={{ color: themeConfig.black30, fontSize: 10 }}>{time}</BaseText>
                <BaseText fontWeight="medium" style={{ color: statusColor, fontSize: 16 }}>{statusCodeToText}</BaseText>
              </View>
            </View>
          </View>
        </TouchableHighlight>
      }}
    />
  </MySafeAreaView>
}