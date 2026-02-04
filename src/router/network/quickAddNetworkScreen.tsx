import { StackScreenProps } from "@react-navigation/stack"
import { RootStackParamList } from ".."
import { Image, StyleSheet, TouchableOpacity, View } from "react-native"
import { FC, useState } from "react"
import { useTheme, useWindowsChange } from "../../utils/hook"
import { SlideHeader } from "../../components/header"
import BaseText from "../../components/text"
import { SearchListView } from "../../components/searchList"

type QuickAddNetworkScreenProps = StackScreenProps<RootStackParamList, 'QuickAddNetworkScreen'>
export const QuickAddNetworkScreen: FC<QuickAddNetworkScreenProps> = ({ navigation, route }) => {
  const { themeConfig } = useTheme()
  const [search, setSearch] = useState('')
  const networkList = [
    {
      icon: '',
      name: 'Ethereum',
      chainId: 1,
      symbol: 'ETH',
      rpc: 'https://mainnet.infura.io/v3/your-infura-id',
    },
    {
      icon: '',
      name: 'Binance Smart ChainBinance Smart ChainBinance Smart ChainBinance Smart ChainBinance Smart Chain',
      chainId: 56,
      symbol: 'BNB',
      rpc: 'https://bsc-dataseed.binance.org/',
    },
    {
      icon: '',
      name: 'Heco',
      chainId: 128,
      symbol: 'HT',
      rpc: 'https://http-mainnet.hecochain.com',
    },
    {
      icon: '',
      name: 'Polygon',
      chainId: 137,
      symbol: 'MATIC',
      rpc: 'https://rpc-mainnet.maticvigil.com',
    },
    {
      icon: '',
      name: 'Fantom',
      chainId: 250,
      symbol: 'FTM',
      rpc: 'https://rpcapi.fantom.network',
    },
    {
      icon: '',
      name: 'Avalanche',
      chainId: 43114,
      symbol: 'AVAX',
      rpc: 'https://api.avax.network/ext/bc/C/rpc',
    },
    {
      icon: '',
      name: 'Arbitrum',
      chainId: 42161,
      symbol: 'ETH',
      rpc: 'https://arb1.arbitrum.io/rpc',
    },
    {
      icon: '',
      name: 'Celo',
      chainId: 42220,
      symbol: 'CELO',
      rpc: 'https://forno.celo.org',
    },
    {
      icon: '',
      name: 'Moonriver',
      chainId: 1285,
      symbol: 'MOVR',
      rpc: 'https://rpc.moonriver.moonbeam.network',
    },
  ]
  const filterList = networkList.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
  return <View style={{ flex: 1, backgroundColor: themeConfig.bgColor }}>
    <SlideHeader title='Quick Add Network' />
    <View style={{ flex: 1 }}>
      <SearchListView
        search={search}
        setSearch={setSearch}
        data={filterList}
        renderItem={({ item }) => <Item item={item} navigation={navigation} />}
        placeholder='Search Network'
      />
    </View>
  </View>
}

const Item: FC<{ item: { icon: string, name: string, chainId: number, symbol: string }, navigation: QuickAddNetworkScreenProps['navigation'] }> = ({ item, navigation }) => {
  const { themeConfig } = useTheme()
  const style = StyleSheet.create({
    btn: {
      height: 32,
      flex: 2,
      backgroundColor: themeConfig.mainBgColor,
      borderRadius: 6,
      alignItems: 'center',
      marginLeft: 20,
      justifyContent: 'center',
    },
    btn2: {
      flex: 1,
      backgroundColor: themeConfig.transparent,
      borderWidth: 1,
      marginLeft: 0,
      borderColor: themeConfig.mainBgColor,
    },
    btnText: {
      color: themeConfig.titleColor,
      fontSize: 12,
      textAlign: 'center'
    }
  })
  return <View style={{ flexDirection: 'row', alignItems: 'center', marginHorizontal: 20, paddingVertical: 12 }}>
    <View style={{ height: '100%' }}>
      {item.icon && item.icon.startsWith('http') ? <Image style={{ width: 40, height: 40 }} source={{ uri: item.icon }} /> : <View style={{ width: 40, height: 40, backgroundColor: themeConfig.f5Color }} />}
    </View>
    <View style={{ flex: 1, marginLeft: 15 }}>
      <BaseText numberOfLines={3} fontWeight={600} style={{ color: themeConfig.titleColor, fontSize: 16 }}>{item.name}</BaseText>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6 }}>
        <BaseText numberOfLines={1} style={{ color: themeConfig.black50, fontSize: 12 }}>ChainId: {item.chainId}</BaseText>
        <View style={{ flex: 1 }} />
        <BaseText numberOfLines={1} style={{ color: themeConfig.black50, fontSize: 12 }}>Symbol: {item.symbol}</BaseText>
      </View>
      <View style={{ flexDirection: 'row', marginTop: 15 }}>
        <TouchableOpacity style={[style.btn, style.btn2]} onPress={() => navigation.navigate('QuickAddNetworkScreen')}>
          <BaseText fontWeight="medium" style={style.btnText}>Add</BaseText>
        </TouchableOpacity>
        <TouchableOpacity style={[style.btn]} onPress={() => navigation.navigate('QuickAddNetworkScreen')}>
          <BaseText style={style.btnText}>Add and switch</BaseText>
        </TouchableOpacity>
      </View>
    </View>
  </View>
}