import { StackScreenProps } from "@react-navigation/stack"
import { RootStackParamList } from ".."
import { ScrollView, StyleSheet, TextInput, TouchableOpacity, View } from "react-native"
import BaseText from "../../components/text"
import { FC, useRef, useState } from "react"
import { useKeyboard, useSleep, useTheme } from "../../utils/hook"
import { SlideHeader } from "../../components/header"
import { DismissableScrollView } from "../../components/fix/dismissableView"
import { MyTextInput } from "../../components/textInput"
import { EditRectIcon } from "../../components/icon/svg"


type ContactDetailScreenProps = StackScreenProps<RootStackParamList, 'ContactDetailScreen'>
export const ContactDetailScreen: FC<ContactDetailScreenProps> = ({ navigation, route }) => {
  const { themeConfig } = useTheme()
  const scrollViewRef = useRef<ScrollView | null>(null)
  const { keyboardHeight } = useKeyboard()
  const { sleep } = useSleep()
  const style = StyleSheet.create({
    title: {
      marginTop: 20,
      marginBottom: 5,
      fontSize: 25,
    },
    item: {
      marginTop: 16,
    },
    itemTitle: {
      fontSize: 14,
      lineHeight: 21,
      color: themeConfig.titleColor,
      marginBottom: 4,
    },
    itemInputTextName: {
      flex: 1,
      height: 56,
      fontSize: 16,
      paddingHorizontal: 16,
      color: themeConfig.titleColor,
    },
    itemInputTextBox: {
      padding: 16,
      backgroundColor: themeConfig.f5Color,
      borderRadius: 12,
    },
    itemInputText: {
      fontSize: 16,
      color: themeConfig.titleColor,
    },
    btn: {
      marginBottom: 30,
      marginTop: 40,
      height: 56,
      borderRadius: 12,
      backgroundColor: themeConfig.mainBgColor,
      alignItems: "center",
      justifyContent: "center",
    },
    btnText: {
      fontSize: 16,
      color: themeConfig.titleColor
    },
  })
  const handlePress = () => {
    // navigation.navigate('SelectAssetScreen', {
    //   callback: async (asset: any) => {
    //     await sleep(250)
    //     navigation.navigate('TransferScreen', asset)
    //   }
    // })
    navigation.navigate('SelectAssetScreen', { type: 'send' })
  }
  const handleEdit = () => {
    navigation.goBack()
    route.params.callback && route.params.callback()
  }
  return <View style={{ flex: 1, backgroundColor: themeConfig.bgColor }}>
    <SlideHeader
      rightBtn={<TouchableOpacity activeOpacity={0.6} style={{ width: 56, height: 56, alignItems: 'center', justifyContent: 'center' }} onPress={handleEdit}>
        <EditRectIcon size={24} fill={themeConfig.black50} />
      </TouchableOpacity>}
      title={route.params.item.name} />
    <DismissableScrollView style={{ flex: 1, paddingHorizontal: 24 }} getRef={(ref: any) => scrollViewRef.current = ref} >
      <View style={style.item} >
        <BaseText fontWeight={600} style={style.itemTitle}>Name</BaseText>
        <View style={style.itemInputTextBox}>
          <BaseText fontWeight={400} style={style.itemInputText}>{route.params.item.name}</BaseText>
        </View>
      </View>
      <View style={style.item} >
        <BaseText fontWeight={600} style={style.itemTitle}>Address</BaseText>
        <View style={style.itemInputTextBox}>
          <BaseText fontWeight={400} style={style.itemInputText}>{route.params.item.address}</BaseText>
        </View>
      </View>
      <View style={style.item} >
        <BaseText fontWeight={600} style={style.itemTitle}>Memo</BaseText>
        <View style={style.itemInputTextBox}>
          <BaseText fontWeight={400} style={style.itemInputText}>{route.params.item.memo}</BaseText>
        </View>
      </View>
      <TouchableOpacity style={style.btn} activeOpacity={0.8} onPress={handlePress}>
        <BaseText fontWeight={400} style={style.btnText}>Send</BaseText>
      </TouchableOpacity>
    </DismissableScrollView>
    <View style={{ height: keyboardHeight }} />
  </View>
}