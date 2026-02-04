import { StackScreenProps } from "@react-navigation/stack"
import { RootStackParamList } from ".."
import { FC, useEffect, useState } from "react"
import { MySafeAreaView } from "../../components/mySafeAreaView"
import { Header } from "../../components/header"
import { useStatusBar, useTheme, useWallet } from "../../utils/hook"
import { TouchableOpacity, View } from "react-native"
import { AddNoBorderIcon, SelectIcon } from "../../components/icon/svg"
import { SearchListView } from "../../components/searchList"
import { getContrastYIQ, stringToColor } from "../../utils/helper"
import { TouchableHighlight } from "react-native-gesture-handler"
import BaseText from "../../components/text"
import { WalletETH } from "../../interface"
import { useNavigation } from "@react-navigation/native"
import { walletService } from "../../service"


type WalletListScreenProps = StackScreenProps<RootStackParamList, 'WalletListScreen'>
export const WalletListScreen: FC<WalletListScreenProps> = ({ navigation, route }) => {
  const { themeConfig } = useTheme()
  const nav = useNavigation();
  const [search, setSearch] = useState('')
  const [select, setSelect] = useState(0)
  const [wallets, setWallets] = useState<WalletETH[]>([])
  const { changeWallet } = useWallet()
  useStatusBar('dark', '#ffffff', 'dark')
  useEffect(() => {
    getData()
  }, [])
  useEffect(() => {
    const unsubscribe = nav.addListener('beforeRemove', () => {
      const oldWallet = wallets.find(item => item.isSelect)
      const wallet = wallets[select]
      if (oldWallet?.address === wallet.address) return
      wallet.isSelect = true
      if (oldWallet) {
        oldWallet.isSelect = false
        walletService.changeWallet(oldWallet)
      }
      walletService.changeWallet(wallet)
      changeWallet(wallet)
    })
    return () => {
      unsubscribe()
    }
  }, [select, wallets])
  const getData = async () => {
    let seletcIndex = 0
    const list = await walletService.getAllWallets()
    if (list) {
      setWallets(list)
      for (let index = 0; index < list.length; index++) {
        const item = list[index];
        if (item.isSelect) {
          seletcIndex = index
          break
        }
      }
      setSelect(seletcIndex)
    }
  }
  const filterWallets = wallets.filter(item => item.name.toLowerCase().includes(search.toLowerCase()) || item.address.toLowerCase().includes(search.toLowerCase()))
  const handleAdd = () => navigation.navigate('SelectCreateWalletScreen', { createCallback: async () => { await getData() } })
  return <MySafeAreaView backgroundColor={themeConfig.bgColor}>
    <Header
      rightBtn={<TouchableOpacity activeOpacity={0.6} style={{ width: 56, height: 56, alignItems: 'center', justifyContent: 'center' }} onPress={handleAdd}>
        <AddNoBorderIcon size={24} fill={themeConfig.black50} />
      </TouchableOpacity>}
      title='Wallets' hideStatusBar />
    <SearchListView
      search={search}
      setSearch={setSearch}
      data={filterWallets}
      renderItem={({ item, index }) => <Item
        select={select === index}
        item={item} navigation={navigation} callback={() => setSelect(index)} />}
      placeholder='Search Name or Address'
    />
  </MySafeAreaView>
}
const Item: FC<{ item: { name: string, address: string }, select: boolean, navigation: WalletListScreenProps['navigation'], callback: (select: number) => void }> = ({ item, select, navigation, callback }) => {
  const { themeConfig } = useTheme()
  const bgColor = stringToColor(item.name)
  const color = getContrastYIQ(bgColor)
  return <TouchableHighlight underlayColor={themeConfig.f5Color} onPress={() => callback(0)}>
    <View style={{ height: 70, flexDirection: 'row', alignItems: 'center', marginHorizontal: 20, }}>
      <View style={{ width: 40, height: 40, backgroundColor: bgColor, alignItems: 'center', justifyContent: 'center' }}>
        <BaseText fontWeight={900} style={{ color, fontSize: 16, textAlign: 'center', lineHeight: 40 }}>{item.name[0]}</BaseText>
      </View>
      <View style={{ marginHorizontal: 15, flex: 1 }}>
        <BaseText numberOfLines={1} fontWeight={600} style={{ color: themeConfig.titleColor, fontSize: 16 }}>{item.name}</BaseText>
        <BaseText style={{ color: themeConfig.black50, fontSize: 12, marginTop: 3 }}>{item.address}</BaseText>
      </View>
      {select ? <SelectIcon size={24} fill={themeConfig.titleColor} /> : <View style={{ width: 24, height: 24 }} />}
    </View>
  </TouchableHighlight>
}