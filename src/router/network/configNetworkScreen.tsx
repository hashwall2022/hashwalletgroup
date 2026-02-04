import { StackScreenProps } from "@react-navigation/stack"
import { RootStackParamList } from ".."
import { DeviceEventEmitter, Image, TouchableHighlight, TouchableOpacity, View } from "react-native"
import { FC, useEffect, useMemo, useRef, useState } from "react"
import { useTheme, useWallet } from "../../utils/hook"
import { SlideHeader } from "../../components/header"
import { AddIcon, AddNoBorderIcon, ReduceIcon } from "../../components/icon/svg"
import BaseText from "../../components/text"
import { SearchListView } from "../../components/searchList"
import { AssetConfig } from "../../interface"
import { assetsService } from "../../service"

type ConfigNetworkScreenProps = StackScreenProps<RootStackParamList, 'ConfigNetworkScreen'>
export const ConfigNetworkScreen: FC<ConfigNetworkScreenProps> = ({ navigation, route }) => {
  const { themeConfig } = useTheme()
  const [search, setSearch] = useState('')
  const [tokenList, setTokenList] = useState<AssetConfig[]>([])
  const { wallet } = useWallet()
  const isChangeRef = useRef(false)
  useEffect(() => {
    getData()
    return () => {
      if (isChangeRef.current) DeviceEventEmitter.emit('updateWalletNetwork')
    }
  }, [])
  const getData = async () => {
    const tokenList = await assetsService.getAllNetWorkWithIsSelect(wallet?.address!)
    setTokenList([...tokenList])
  }
  const handleAddNetwork = () => navigation.navigate('EditNetworkScreen', {})
  const handleNetworkState = async (item: AssetConfig) => {
    const tokenIDs = item.tokens?.map((item) => item.id) || []
    const flag = !item.isSelect
    const ids = [item.id, ...(flag ? [] : tokenIDs)]
    await assetsService.changeAssetsSelectStatus(wallet?.address!, ids, flag)
    await getData()
    isChangeRef.current = true
  }
  const handleAddTokenCallback = () => {
    isChangeRef.current = true
    getData()
  }
  const filterList = tokenList.filter((item: any) => {
    let flag = false
    if (search.startsWith('0x')) flag = item.address.toLowerCase().includes(search.toLowerCase())
    if (flag) return flag
    else return item.name.toLowerCase().includes(search.toLowerCase())
  })
  const rightBtn = useMemo(() => <TouchableOpacity activeOpacity={0.6} style={{ width: 56, height: 56, alignItems: 'center', justifyContent: 'center' }} onPress={handleAddNetwork}>
    <AddNoBorderIcon size={24} fill={themeConfig.black50} />
  </TouchableOpacity>, [])
  return <View style={{ flex: 1, backgroundColor: themeConfig.bgColor }}>
    {/* <SlideHeader title='Networks' rightBtn={rightBtn} /> */}
    <SlideHeader title='Networks' />
    <SearchListView
      search={search}
      nullLabel="No network found"
      setSearch={setSearch}
      data={filterList}
      renderItem={({ item }) => <Item callback={handleAddTokenCallback} handleNetworkState={handleNetworkState} item={item} navigation={navigation} />}
      placeholder='Search Network'
    />
  </View>
}

interface ItemProps {
  item: AssetConfig
  handleNetworkState: (item: AssetConfig) => void
  navigation: ConfigNetworkScreenProps['navigation']
  callback: () => void
}
const Item: FC<ItemProps> = ({ item, navigation, handleNetworkState, callback }) => {
  const { themeConfig } = useTheme()
  const image = useMemo(() => <Image source={{ uri: item.icon! }} style={{ backgroundColor: themeConfig.f5Color, borderWidth: 1, borderColor: themeConfig.f5Color, borderRadius: 20, overflow: 'hidden', width: 40, height: 40 }} />, [item])
  const tokenNum = item.tokens?.length || 0
  const tokenNumSeletNum = item.tokens?.filter((item) => item.isSelect).length || 0
  return <TouchableHighlight
    onPress={() => navigation.navigate('TokenListScreen', { item, callback })}
    underlayColor={themeConfig.black10}
    style={{ paddingHorizontal: 20, paddingVertical: 5 }}>
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      {image}
      <View style={{ marginHorizontal: 15, flex: 1, justifyContent: 'center' }}>
        <BaseText numberOfLines={2} fontWeight={600} style={{ color: themeConfig.titleColor, fontSize: 16 }}>{item.name}</BaseText>
        <BaseText numberOfLines={1} style={{ color: themeConfig.black50, fontSize: 12, marginTop: 3 }}>
          {tokenNum} {tokenNum > 1 ? 'tokens' : 'token'}
          {tokenNum === 0 ? '' : `  /  ${tokenNumSeletNum} selected`}
        </BaseText>
      </View>
      <TouchableOpacity onPress={() => handleNetworkState(item)} style={{ height: 70, paddingHorizontal: 15, alignItems: 'center', justifyContent: 'center' }}>
        {item.isSelect ? <ReduceIcon size={24} fill={themeConfig.black30} /> : <AddIcon size={24} fill={themeConfig.blackColor} />}
      </TouchableOpacity>
    </View>
  </TouchableHighlight>
}