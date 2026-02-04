import { StackScreenProps } from "@react-navigation/stack";
import { FC } from "react";
import { RootStackParamList } from "..";
import { StyleSheet, TouchableHighlight, TouchableOpacity, View } from "react-native";
import BaseText from "../../components/text";
import { ModalContent } from "../../components/modal/modalContent";
import { useTheme, useWindowsChange } from "../../utils/hook";
import { getContrastYIQ, stringToColor } from "../../utils/helper";
import { ArrowRightIcon, CollectionIcon, CopyIcon, RefreshIcon, ShareIcon } from "../../components/icon/svg";
import { useIsFocused } from "@react-navigation/native";
type WebviewMenuScreenProps = StackScreenProps<RootStackParamList, 'WebviewMenuScreen'>
export const WebviewMenuScreen: FC<WebviewMenuScreenProps> = ({ navigation, route }) => {
  const { themeConfig } = useTheme()
  const isFocused = useIsFocused()
  const { safeArea } = useWindowsChange()
  const style = StyleSheet.create({
    container: {
      width: '100%',
      paddingTop: 20,
      // paddingHorizontal: 20,
    },
  })
  // const item: any = null
  const item = {
    name: 'Wallet 1',
    address: '0x8cE60Fc0158dB2F9AB93359FCcb590d566BACcf7',
  }
  const menuList = [
    {
      icon: <RefreshIcon size={36} fill={themeConfig.black50} />,
      title: 'Refresh',
      onPress: () => { },
    },
    {
      icon: <CopyIcon size={36} fill={themeConfig.black50} />,
      title: 'Copy',
      onPress: () => { },
    },
    {
      icon: <CollectionIcon size={36} fill={themeConfig.black50} />,
      title: 'Collect',
      onPress: () => { },
    },
    {
      icon: <ShareIcon size={36} fill={themeConfig.black50} />,
      title: 'Share',
      onPress: () => { },
    }
  ]
  const renderCurrentWallet = () => {
    if (item) {
      const bgColor = stringToColor(item.name)
      const color = getContrastYIQ(bgColor)
      return <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 20, paddingHorizontal: 20 }}>
        <View style={{ width: 40, height: 40, backgroundColor: bgColor, alignItems: 'center', justifyContent: 'center' }}>
          <BaseText fontWeight={900} style={{ color, fontSize: 16, textAlign: 'center', lineHeight: 40 }}>{item.name[0]}</BaseText>
        </View>
        <View style={{ marginHorizontal: 15, flex: 1 }}>
          <BaseText numberOfLines={1} fontWeight={600} style={{ color: themeConfig.titleColor, fontSize: 16 }}>{item.name}</BaseText>
          <BaseText numberOfLines={3} style={{ color: themeConfig.black50, fontSize: 12, marginTop: 3 }}>{item.address}</BaseText>
        </View>
        <ArrowRightIcon size={24} fill={themeConfig.black50} />
      </View>
    }
    return <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 20 }}>
      <BaseText style={{ color: themeConfig.black50, fontSize: 16, flex: 1, textAlign: 'center' }}>No Wallet</BaseText>
    </View>
  }
  return <ModalContent navigation={navigation} routerKey={route.key} isFocused={isFocused}>
    {route.params.showWallet ? <View style={style.container}>
      <BaseText fontWeight={600} style={{ color: themeConfig.descColor, fontSize: 16, marginHorizontal: 20 }}>Current Wallet</BaseText>
      <View style={{ height: 1, backgroundColor: themeConfig.f5Color, marginTop: 15 }} />
      <TouchableHighlight underlayColor={themeConfig.f5Color} onPress={() => { }}>
        {renderCurrentWallet()}
      </TouchableHighlight>
      <View style={{ height: 1, backgroundColor: themeConfig.f5Color, marginBottom: 15 }} />
    </View> : <View style={{ height: 15 }} />}
    <View style={{ flexDirection: 'row', marginHorizontal: 20 }}>
      {menuList.map((item, index) => {
        return <TouchableOpacity key={index} onPress={item.onPress} style={{ flex: 1, marginRight: index === menuList.length - 1 ? 0 : 20 }}>
          <View style={{ backgroundColor: themeConfig.lightMaskBgColor, borderRadius: 10, paddingVertical: 15, alignItems: 'center' }}>
            {item.icon}
          </View>
          <BaseText style={{ color: themeConfig.descColor, fontSize: 14, textAlign: 'center', marginTop: 8 }}>{item.title}</BaseText>
        </TouchableOpacity>
      })}
    </View>
    <View style={{ height: safeArea.bottom > 0 ? safeArea.bottom : 20 }} />
  </ModalContent>
}