import { StackScreenProps } from "@react-navigation/stack"
import { RootStackParamList } from ".."
import { FC, useEffect, useRef, useState } from "react"
import { MySafeAreaView } from "../../components/mySafeAreaView"
import BaseText from "../../components/text"
import { useTheme } from "../../utils/hook"
import { FlatList, Image, StyleSheet, TextInput, TouchableOpacity, View } from "react-native"
import { ClearIcon, HistoryIcon, SearchIcon } from "../../components/icon/svg"
import { MyTextInput } from "../../components/textInput"


type BrowserSearchScreenProps = StackScreenProps<RootStackParamList, 'BrowserSearchScreen'>
export const BrowserSearchScreen: FC<BrowserSearchScreenProps> = ({ navigation, route }) => {
  const { themeConfig } = useTheme()
  const [search, setSearch] = useState('')
  const inputRef = useRef<TextInput | null>(null)
  const HEIGHT = 45
  const style = StyleSheet.create({
    itemInputText: {
      flex: 1,
      height: HEIGHT,
      fontSize: 16,
      paddingHorizontal: 12,
      backgroundColor: themeConfig.f5Color,
      borderRadius: 16,
      color: themeConfig.titleColor,
      justifyContent: 'center',
    },
  })
  useEffect(() => {
    inputRef.current?.focus()
  }, [])
  const history = [
    {
      icon: "",
      title: "PancakeSwap",
      url: "https://pancakeswap.finance/",
    },
    {
      icon: "",
      title: "google",
      url: "https://www.google.com/",
    }
  ]
  const handleSearch = () => { }
  const handleClose = () => navigation.goBack()
  const handleClear = () => { }
  return <MySafeAreaView backgroundColor={themeConfig.bgColor}>
    <View style={{ height: HEIGHT, flexDirection: 'row', alignItems: 'center', marginTop: 8, marginLeft: 24, marginRight: 12, marginBottom: 12 }}>
      <MyTextInput
        leftIcon={<View style={{ marginLeft: 12 }}><SearchIcon size={16} fill={themeConfig.black30} /></View>}
        containerStyle={{ flex: 1 }}
        returnKeyType="done"
        getRef={(ref) => inputRef.current = ref}
        onSubmitEditing={handleSearch}
        selectionColor={themeConfig.mainBgColor}
        style={style.itemInputText}
        value={search}
        onChangeText={setSearch}
        placeholder="Search Dapp or enter URL"
      />
      <TouchableOpacity activeOpacity={0.8} style={{ height: HEIGHT, paddingHorizontal: 12, alignItems: 'center', justifyContent: 'center' }} onPress={handleClose}>
        <BaseText style={{ color: themeConfig.titleColor, fontSize: 16 }}>Cancel</BaseText>
      </TouchableOpacity>
    </View>
    <View style={{ flexDirection: 'row', alignItems: 'center', marginHorizontal: 24, marginVertical: 6 }}>
      <HistoryIcon size={16} fill={themeConfig.descColor} />
      <BaseText fontWeight='medium' style={{ fontSize: 16, color: themeConfig.descColor, marginLeft: 8 }}>History record</BaseText>
      <View style={{ flex: 1 }} />
      <TouchableOpacity activeOpacity={0.8} onPress={handleClear} style={{ paddingVertical: 6, paddingLeft: 20 }}>
        <ClearIcon size={16} fill={themeConfig.descColor} />
      </TouchableOpacity>
    </View>
    <FlatList
      style={{ flex: 1 }}
      data={history}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({ item, index }) => <TouchableOpacity activeOpacity={0.8} style={{ marginHorizontal: 24, flexDirection: 'row', marginTop: 12, }}>
        <View style={{ width: 25, height: 25, borderRadius: 4, backgroundColor: themeConfig.f5Color, alignItems: 'center', justifyContent: 'center' }}>
          {item.icon && item.icon.startsWith('http') ? <Image style={{ width: 24, height: 24 }} source={{ uri: item.icon }} /> : null}
        </View>
        <View style={{ marginLeft: 12, flex: 1 }}>
          <BaseText fontWeight='medium' style={{ color: themeConfig.titleColor, fontSize: 16 }}>{item.title}</BaseText>
          <BaseText numberOfLines={2} style={{ color: themeConfig.black30, fontSize: 12, marginTop: 4 }}>{item.url}</BaseText>
        </View>
      </TouchableOpacity>}
    />
  </MySafeAreaView >
}