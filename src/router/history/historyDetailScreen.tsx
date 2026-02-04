import { StackScreenProps } from "@react-navigation/stack"
import { RootStackParamList } from ".."
import { TouchableOpacity, View } from "react-native"
import BaseText from "../../components/text"
import { FC } from "react"
import { MySafeAreaView } from "../../components/mySafeAreaView"
import { useTheme, useWindowsChange } from "../../utils/hook"
import { Header } from "../../components/header"
import { Icon } from "./icon"
import { formatDateTime } from "../../utils/helper"
import { ArrowRightIcon } from "../../components/icon/svg"

type HistoryDetailScreenProps = StackScreenProps<RootStackParamList, 'HistoryDetailScreen'>
export const HistoryDetailScreen: FC<HistoryDetailScreenProps> = ({ navigation, route }) => {
  const { themeConfig } = useTheme()
  const { safeArea, width } = useWindowsChange()
  const { transaction } = route.params
  const isTransfer = transaction.type === 'Send'
  const symbol = isTransfer ? '-' : '+'
  const list = [
    {
      title: 'Date',
      value: formatDateTime(transaction.time),
    },
    {
      title: isTransfer ? 'Receiver' : 'Sender',
      value: transaction.address,
    },
    {
      title: 'Fee',
      value: (transaction.fee || '0') + ' ' + transaction.chainCode,
      isBold: true
    },
    {
      title: 'Status',
      value: transaction.status === 1 ? 'Success' : transaction.status === 0 ? 'Pending' : 'Fail',
      bgColor: transaction.status === 1 ? themeConfig.successColor : transaction.status === 0 ? themeConfig.pendingColor : themeConfig.errorColor
    }
  ]
  return <MySafeAreaView backgroundColor={themeConfig.bgColor}>
    <Header title='Detail' hideStatusBar />
    <View style={{ flexDirection: 'column', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 32 }}>
      <Icon isTransfer={isTransfer} size={56} iconSize={33} />
      <BaseText fontWeight={500} style={{ fontSize: 18, color: themeConfig.titleColor, marginTop: 16 }}>{isTransfer ? 'Sent' : 'Received'}</BaseText>
      <BaseText fontWeight={600} style={{ fontSize: 32, color: themeConfig.titleColor, marginTop: 4 }}>{symbol}{route.params.transaction.amount} {route.params.transaction.cionCode}</BaseText>
    </View>
    <View style={{ marginHorizontal: 24, paddingTop: 16, borderTopColor: themeConfig.black10, borderBottomColor: themeConfig.black10, borderTopWidth: 1, borderBottomWidth: 1 }}>
      {list.map((item, index) => {
        const isStatus = item.title === 'Status'
        return <View key={index} style={{ flexDirection: 'row', marginBottom: 16 }}>
          <BaseText fontWeight={400} style={{ marginRight: 50, fontSize: 14, color: themeConfig.black50 }}>{item.title}</BaseText>
          <View style={{ flex: 1, ...(isStatus ? { flexDirection: 'row', justifyContent: 'flex-end' } : {}) }}>
            {item.title === 'Status' ?
              <View style={{ backgroundColor: item.bgColor, paddingHorizontal: 8, borderRadius: 12, height: 20, justifyContent: 'center', alignItems: 'center' }}>
                <BaseText fontWeight={500} style={{ fontSize: 12, color: themeConfig.titleColor }}>{item.value}</BaseText>
              </View>
              :
              <BaseText fontWeight={item.isBold ? 600 : 400} style={{ fontSize: 14, color: themeConfig.titleColor, textAlign: 'right' }}>{item.value}</BaseText>}
          </View>
        </View>
      })}
    </View>
    <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 7 }}>
      <TouchableOpacity activeOpacity={0.6} style={{ flexDirection: 'row', height: 36, alignItems: 'center' }}>
        <BaseText fontWeight={500} style={{ fontSize: 14, color: themeConfig.mainBgColor }}>View More Details</BaseText>
        <ArrowRightIcon fill={themeConfig.mainBgColor} size={18} />
      </TouchableOpacity>
    </View>
  </MySafeAreaView>
}