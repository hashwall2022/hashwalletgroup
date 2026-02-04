
import { RootStackParamList } from ".."
import { Image, TouchableHighlight, View } from "react-native"
import BaseText from "../../components/text"
import { FC, useEffect, useMemo, useState } from "react"
import { useTheme, useWallet } from "../../utils/hook"
import { Header } from "../../components/header"
import { SearchListView } from "../../components/searchList"
import { ArrowRightIcon } from "../../components/icon/svg"
import { StackScreenProps } from "@react-navigation/stack"
import { AssetsService } from "../../service/AssetsService"
import { hideString } from "../../utils/helper"
interface NetworkItem {
  icon: string
  name: string
  address: string
}
type SelectAssetScreenProps = StackScreenProps<RootStackParamList, 'SelectAssetScreen'>
export const SelectAssetScreen: FC<SelectAssetScreenProps> = ({ navigation, route }) => {
  const { themeConfig } = useTheme()
  const [search, setSearch] = useState('')
  const { wallet } = useWallet()
  const [tokenList, setTokenList] = useState<NetworkItem[]>([])
  useEffect(() => {
    init()
  }, [])
  const init = async () => {
    if (!wallet) return
    const addresses = [wallet.address, wallet.btcAddress, wallet.tronAddress, wallet.solAddress]
    const list = AssetsService.PrivateKeyTypes.map((item, index) => ({ icon: item.icon, name: item.label, address: addresses[index] }))
    setTokenList(list)
  }
  return <View style={{ flex: 1, backgroundColor: themeConfig.bgColor }}>
    <Header title='Select Network' />
    <SearchListView
      search={search}
      setSearch={setSearch}
      hideSearch={true}
      data={tokenList}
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
      placeholder=''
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