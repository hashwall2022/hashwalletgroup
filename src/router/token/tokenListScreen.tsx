
import { RootStackParamList } from ".."
import { Image, TouchableOpacity, TouchableHighlight, View } from "react-native"
import BaseText from "../../components/text"
import { FC, useEffect, useMemo, useRef, useState } from "react"
import { useTheme, useWallet } from "../../utils/hook"
import { SlideHeader } from "../../components/header"
import { SearchListView } from "../../components/searchList"
import { AddIcon, AddNoBorderIcon, ReduceIcon } from "../../components/icon/svg"
import { StackScreenProps } from "@react-navigation/stack"
import { AssetConfig, TokenConfig } from "../../interface"
import { assetsService } from "../../service"
type TokenListScreenProps = StackScreenProps<RootStackParamList, 'TokenListScreen'>
export const TokenListScreen: FC<TokenListScreenProps> = ({ navigation, route }) => {
  const { themeConfig } = useTheme()
  const [search, setSearch] = useState('')
  const [tokenList, setTokenList] = useState<AssetConfig[]>([])
  const { wallet } = useWallet()
  const { item, callback } = route.params
  const isChangeRef = useRef(false)
  useEffect(() => {
    getData()
    return () => {
      if (isChangeRef.current) callback()
    }
  }, [])
  const getData = async () => {
    const tokenList = await assetsService.getTokensWithIsSelect(item.id, wallet?.address!)
    setTokenList(tokenList)
  }
  const handleAddToken = () => {
    navigation.navigate('AddTokenScreen', {
      type: item.type,
      parentID: item.id,
      rpc: item.rpcUrl,
      callback: getData
    })
    isChangeRef.current = true
  }
  const handleEditToken = (token: TokenConfig) => {
    navigation.navigate('AddTokenScreen', {
      type: item.type,
      item: token,
      parentID: item.id,
      rpc: item.rpcUrl,
      callback: getData
    })
    isChangeRef.current = true
  }
  const handleTokenState = async (token: TokenConfig) => {
    if (token.isSelect) {
      // 取消选择
      await assetsService.changeAssetsSelectStatus(wallet?.address!, [token.id], false)
    }
    else {
      const ids = item.isSelect ? [token.id] : [item.id, token.id]
      await assetsService.changeAssetsSelectStatus(wallet?.address!, ids, true)
    }
    await getData()
    isChangeRef.current = true
  }
  const filterList = tokenList.filter((item: any) => {
    let flag = false
    if (search.startsWith('0x')) flag = item.address.toLowerCase().includes(search.toLowerCase())
    if (flag) return flag
    else return item.name.toLowerCase().includes(search.toLowerCase())
  })
  const rightBtn = useMemo(() => <TouchableOpacity activeOpacity={0.6} style={{ width: 56, height: 56, alignItems: 'center', justifyContent: 'center' }} onPress={handleAddToken}><AddNoBorderIcon size={24} fill={themeConfig.black50} /></TouchableOpacity>, [])
  return <View style={{ flex: 1, backgroundColor: themeConfig.bgColor }}>
    <SlideHeader title={`${item.name}`} rightBtn={rightBtn} />
    <SearchListView
      nullLabel="No token found"
      search={search}
      setSearch={setSearch}
      data={filterList}
      renderItem={({ item }) => <Item handleEditToken={handleEditToken} handleTokenState={handleTokenState} item={item} />}
      placeholder='Search Token or address'
    />
  </View>
}
interface ItemProps {
  item: TokenConfig
  handleTokenState: (item: TokenConfig) => void
  handleEditToken: (item: TokenConfig) => void
}
const Item: FC<ItemProps> = ({ item, handleEditToken, handleTokenState }) => {
  const { themeConfig } = useTheme()
  const isCustom = item?.id.includes('custom')
  const image = useMemo(() => <Image source={{ uri: item.icon! }} style={{ borderWidth: 1, width: 40, height: 40 }} />, [item])
  return <TouchableHighlight
    onPress={() => handleEditToken(item)}
    underlayColor={themeConfig.black10}
    style={{ paddingHorizontal: 20, paddingVertical: 5 }}>
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      {image}
      <View style={{ marginHorizontal: 15, flex: 1, justifyContent: 'center' }}>
        <BaseText numberOfLines={1} fontWeight={600} style={{ color: themeConfig.titleColor, fontSize: 16 }}>{item.symbol}</BaseText>
        <BaseText style={{ color: themeConfig.black50, fontSize: 12, marginTop: 2 }}>{item.desc}</BaseText>
      </View>
      {isCustom ? <BaseText style={{
        backgroundColor: themeConfig.successColor,
        borderRadius: 10,
        paddingHorizontal: 10,
        color: themeConfig.bgColor,
        height: 20,
        lineHeight: 20,
        fontSize: 10
      }}>Custom</BaseText> : null}
      <TouchableOpacity onPress={() => handleTokenState(item)} style={{ height: 70, paddingHorizontal: 15, alignItems: 'center', justifyContent: 'center' }}>
        {item.isSelect ? <ReduceIcon size={24} fill={themeConfig.black30} /> : <AddIcon size={24} fill={themeConfig.blackColor} />}
      </TouchableOpacity>
    </View>
  </TouchableHighlight>
}