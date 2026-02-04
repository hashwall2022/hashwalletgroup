
import { RootStackParamList } from ".."
import { StyleSheet, TouchableHighlight, TouchableOpacity, View } from "react-native"
import BaseText from "../../components/text"
import { FC, useState } from "react"
import { useTheme } from "../../utils/hook"
import { SlideHeader } from "../../components/header"
import { SearchListView } from "../../components/searchList"
import { StackScreenProps } from "@react-navigation/stack"
import { NullView } from "../../components/null"
import { getContrastYIQ, stringToColor } from "../../utils/helper"


type SelectContactAndWalletScreenProps = StackScreenProps<RootStackParamList, 'SelectContactAndWalletScreen'>
export const SelectContactAndWalletScreen: FC<SelectContactAndWalletScreenProps> = ({ navigation, route }) => {
  const { themeConfig } = useTheme()
  const [navIndex, setNavIndex] = useState(0)
  const [search, setSearch] = useState('')
  const style = StyleSheet.create({
    headerBox: {
      paddingVertical: 8,
      paddingHorizontal: 24,
      height: 56,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: themeConfig.f2Color,
      flex: 1,
      borderRadius: 12,
    },
    headerItem: {
      flex: 1,
      margin: 4,
      height: 32,
      backgroundColor: themeConfig.f2Color,
      borderRadius: 10,
      alignItems: 'center',
      justifyContent: 'center',
    },
    headerItemActive: {
      backgroundColor: themeConfig.bgColor
    },
    headerItemText: {
      fontSize: 14,
      textAlign: 'center',
      color: themeConfig.black50
    },
    headerItemTextActive: {
      color: themeConfig.blackColor
    }
  })
  const wallets = [
    {
      name: 'Wallet 1',
      address: '0x8cE60Fc0158dB2F9AB93359FCcb590d566BACcf7',
    },
    {
      name: 'My Wallet',
      address: '0x8cE60Fc0158dB2F9AB93359FCcb590d566BACcf7',
    },
  ]
  const contacts = [
    {
      name: 'John Doe',
      address: '0x8cE60Fc0158dB2F9AB93359FCcb590d566BACcf7',
    },
    {
      name: 'Tom',
      address: '0x8cE60Fc0158dB2F9AB93359FCcb590d566BACcf7',
    },
  ]
  const headerTitles = ['Contacts', 'Wallets']
  return <View style={{ flex: 1, backgroundColor: themeConfig.bgColor }}>
    <SlideHeader
      title=''
      mainNode={<View style={style.headerBox}>
        <View style={style.header}>
          {headerTitles.map((item, index) => {
            const isActived = navIndex === index
            const fontWeight = isActived ? 600 : 500
            return <TouchableOpacity activeOpacity={1} key={index} style={[style.headerItem, isActived && style.headerItemActive]} onPress={() => setNavIndex(index)}>
              <BaseText fontWeight={fontWeight} style={[style.headerItemText, isActived && style.headerItemTextActive]}>{item}</BaseText>
            </TouchableOpacity>
          })}
        </View>
      </View>}
    />
    {/* <NullView containerStyle={{ marginTop: 100 }} /> */}
    <SearchListView
      search={search}
      setSearch={setSearch}
      data={navIndex === 0 ? contacts : wallets}
      renderItem={({ item }) => <Item item={item} navigation={navigation} callback={() => {
        navigation.goBack()
      }} />}
      placeholder='Search Name or Address'
    />
  </View>
}

const Item: FC<{item: { name: string, address: string }, navigation: SelectContactAndWalletScreenProps['navigation'], callback: (select: number) => void}> = ({ item, navigation, callback }) => {
  const { themeConfig } = useTheme()
  const bgColor = stringToColor(item.name)
  const color = getContrastYIQ(bgColor)
  return <TouchableHighlight underlayColor={themeConfig.f5Color} onPress={() => callback(1)} >
    <View
      style={{ height: 70, flexDirection: 'row', alignItems: 'center', marginHorizontal: 20, }}>
      <View style={{ width: 40, height: 40, backgroundColor: bgColor, alignItems: 'center', justifyContent: 'center' }}>
        <BaseText fontWeight={900} style={{ color, fontSize: 16, textAlign: 'center', lineHeight: 40 }}>{item.name[0]}</BaseText>
      </View>
      <View style={{ marginHorizontal: 15, flex: 1 }}>
        <BaseText numberOfLines={1} fontWeight={600} style={{ color: themeConfig.titleColor, fontSize: 16 }}>{item.name}</BaseText>
        <BaseText numberOfLines={1} style={{ color: themeConfig.black50, fontSize: 12, marginTop: 3 }}>{item.address}</BaseText>
      </View>
    </View>
  </TouchableHighlight>
}