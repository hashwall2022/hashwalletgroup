import { StackScreenProps } from "@react-navigation/stack"
import { RootStackParamList } from ".."
import { Image, TouchableHighlight, View } from "react-native"
import { FC, useEffect, useMemo, useState } from "react"
import { useTheme, useWallet } from "../../utils/hook"
import { Header } from "../../components/header"
import { ArrowRightIcon } from "../../components/icon/svg"
import BaseText from "../../components/text"
import { SearchListView } from "../../components/searchList"
import { assetsService } from "../../service"
import { hideString } from "../../utils/helper"

interface NetworkItem {
  icon: string
  name: string
  address: string
}
type SelectNetworkScreenProps = StackScreenProps<RootStackParamList, 'SelectNetworkScreen'>
export const SelectNetworkScreen: FC<SelectNetworkScreenProps> = ({ navigation, route }) => {
  const { type } = route.params
  const { themeConfig } = useTheme()
  const [search, setSearch] = useState('')
  const { wallet } = useWallet()
  const [tokenList, setTokenList] = useState<NetworkItem[]>([])
  useEffect(() => {
    init()
  }, [])
  const init = async () => {
    if (!wallet) return

    if (type === 'send') {

    }
    else {
      const addresses = [wallet.address, wallet.btcAddress, wallet.solAddress, wallet.tronAddress]
      const list = assetsService.getNetworkList().map((item, index) => ({ icon: item.icon!, name: index === 0 ? 'Evm' : item.label, address: addresses[index] }))
      setTokenList(list)
    }

  }
  const list = useMemo(() => tokenList.filter((item: any) => {
    let flag = false
    if (search.startsWith('0x')) flag = item.address.toLowerCase().includes(search.toLowerCase())
    if (flag) return flag
    else return item.name.toLowerCase().includes(search.toLowerCase())
  }), [tokenList, search])
  return <View style={{ flex: 1, backgroundColor: themeConfig.bgColor }}>
    <Header
      title='Select Network' />
    <SearchListView
      search={search}
      setSearch={setSearch}
      data={list}
      nullLabel="No network found"
      renderItem={({ item, index }) => <Item
        item={item}
        callback={() => {
          if (route.params.type === 'send') {
            // navigation.navigate('SendScreen', { token: item })
          }
          else {
            navigation.navigate('ReceiveScreen', {
              type: item.name,
              address: item.address,
              icon: item.icon,
            })
          }
        }} />}
      placeholder='Search Network or address'
    />
  </View>
}
const Item: FC<{ item: NetworkItem, callback: () => void }> = ({ item, callback }) => {
  const { themeConfig } = useTheme()
  const image = useMemo(() => <Image source={{ uri: item.icon }} style={{ width: 40, height: 40 }} />, [item])
  return <TouchableHighlight underlayColor={themeConfig.f5Color} onPress={() => callback()} >
    <View style={{ height: 70, flexDirection: 'row', alignItems: 'center', marginHorizontal: 20 }}>
      {image}
      <View style={{ marginHorizontal: 15, flex: 1 }}>
        <BaseText numberOfLines={1} fontWeight={600} style={{ color: themeConfig.titleColor, fontSize: 16 }}>{item.name}</BaseText>
        <BaseText numberOfLines={1} style={{ color: themeConfig.black50, fontSize: 12, marginTop: 3 }}>{hideString(item.address, 12, 6)}</BaseText>
      </View>
      <ArrowRightIcon size={24} fill={themeConfig.black50} />
    </View>
  </TouchableHighlight>
}