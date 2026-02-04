import { StackScreenProps } from "@react-navigation/stack"
import { RootStackParamList } from ".."
import { FlatList, Image, Platform, ScrollView, StatusBar, StyleSheet, TouchableOpacity, View } from "react-native"
import BaseText from "../../components/text"
import { FC, Fragment } from "react"
import { useTheme, useWindowsChange } from "../../utils/hook"
import { ScanIcon } from "../../components/icon/svg"


type BrowserScreenProps = StackScreenProps<RootStackParamList, 'BrowserScreen'>
export const BrowserScreen: FC<BrowserScreenProps> = ({ navigation, route }) => {
  const { themeConfig } = useTheme()
  const { safeArea, width } = useWindowsChange()
  const HEIGHT = 45
  const style = StyleSheet.create({
    itemInputText: {
      flex: 1,
      height: HEIGHT,
      fontSize: 16,
      paddingHorizontal: 16,
      backgroundColor: themeConfig.f5Color,
      borderRadius: 16,
      color: themeConfig.titleColor,
      justifyContent: 'center',
    },
  })
  const hotDappList = [
    {
      icon: "",
      name: "PancakeSwap",
      url: "https://pancakeswap.finance/",
    },
    {
      icon: "",
      name: "ApeSwap",
      url: "https://app.apeswap.finance/",
    },
    {
      icon: "",
      name: "GooseFinance",
      url: "https://www.goosedefi.com/",
    },
    {
      icon: "",
      name: "BakerySwap",
      url: "https://www.bakeryswap.org/",
    },
    {
      icon: "",
      name: "JulSwap",
      url: "https://julswap.com/",
    },
    {
      icon: "",
      name: "BeltFinance",
      url: "https://belt.fi/",
    },
    {
      icon: "",
      name: "Ellipsis",
      url: "https://ellipsis.finance/",
    },
    {
      icon: "",
      name: "BeefyFinance",
      url: "https://app.beefy.finance/",
    },
    {
      icon: "",
      name: "AutoFarm",
      url: "https://autofarm.network/",
    },
    {
      icon: "",
      name: "PancakeHunny",
      url: "https://pancakehunny.finance/",
    }
  ]
  const dappList = [
    {
      icon: "",
      name: "PancakeSwap",
      url: "https://pancakeswap.finance/",
      desc: "The #1 AMM and yield farm on Binance Smart Chain (BSC).",
    },
    {
      icon: "",
      name: "ApeSwap",
      url: "https://app.apeswap.finance/",
      desc: "ApeSwap is an Automated Market Maker, Yield Farming, and Staking platform on Binance Smart Chain.",
    }

  ]
  const handleSearch = () => navigation.navigate('BrowserSearchScreen')
  return <View style={{ flex: 1 }}>
    <View style={{ height: Platform.select({ ios: safeArea.top > 0 ? safeArea.top : 10, android: StatusBar.currentHeight }) }} />
    <View style={{ height: HEIGHT, flexDirection: 'row', alignItems: 'center', marginTop: 8, marginLeft: 24, marginRight: 12, marginBottom: 12 }}>
      <TouchableOpacity activeOpacity={0.8} style={style.itemInputText} onPress={handleSearch}>
        <BaseText style={{ color: themeConfig.black30, fontSize: 16 }}>Search Dapp or enter URL</BaseText>
      </TouchableOpacity>
      <TouchableOpacity activeOpacity={0.8} style={{ height: HEIGHT, paddingHorizontal: 12, alignItems: 'center', justifyContent: 'center' }}>
        <ScanIcon size={24} fill={themeConfig.titleColor} />
      </TouchableOpacity>
    </View>
    <FlatList
      data={dappList}
      keyExtractor={(item, index) => index.toString()}
      ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: themeConfig.black10, marginHorizontal: 24 }} />}
      ListHeaderComponent={<>
        <BaseText fontWeight={900} style={{ fontSize: 16, color: themeConfig.titleColor, marginHorizontal: 24, marginTop: 12 }}>Hot Dapps</BaseText>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: 24 }}>
          {hotDappList.map((item, index) => {
            const w = (width - 48 - 16 * 4) / 5
            const imageWidth = w
            return <TouchableOpacity key={index} style={{ marginTop: 12, alignItems: 'center', justifyContent: 'flex-start', marginLeft: index % 5 === 0 ? 0 : 16, width: w }} onPress={() => navigation.navigate('WebViewScreen', { url: item.url })}>
              {item.icon && item.icon.startsWith('http') ? <Image style={{ width: imageWidth, height: imageWidth, borderRadius: 8 }} source={{ uri: item.icon }} /> : <View style={{ width: imageWidth, height: imageWidth, borderRadius: 5, backgroundColor: themeConfig.f5Color }} />}
              <BaseText numberOfLines={2} fontWeight='medium' style={{ fontSize: 12, marginTop: 5, color: themeConfig.titleColor }}>{item.name}</BaseText>
            </TouchableOpacity>
          })}
        </View>
        <BaseText fontWeight={900} style={{ fontSize: 16, color: themeConfig.titleColor, marginHorizontal: 24, marginTop: 24 }}>Dapps</BaseText>
      </>}
      renderItem={({ item, index }) => <TouchableOpacity activeOpacity={0.8} style={{ flexDirection: 'row', marginHorizontal: 24, alignItems: 'center', paddingVertical: 16 }}>
        <View style={{ width: 56, height: 56, borderRadius: 8, backgroundColor: themeConfig.f5Color, alignItems: 'center', justifyContent: 'center' }}>
          {item.icon && item.icon.startsWith('http') ? <Image style={{ width: 24, height: 24 }} source={{ uri: item.icon }} /> : null}
        </View>
        <View style={{ marginLeft: 12, flex: 1 }}>
          <BaseText fontWeight='medium' style={{ color: themeConfig.titleColor, fontSize: 16 }}>{item.name}</BaseText>
          <BaseText numberOfLines={2} style={{ color: themeConfig.descColor, fontSize: 12, marginTop: 4 }}>{item.desc}</BaseText>
        </View>
      </TouchableOpacity>}
    />
  </View>
}
