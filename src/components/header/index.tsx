import { FC } from "react";
import { Platform, StatusBar, StyleSheet, TouchableOpacity, View } from "react-native";
import { CloseWithoutBgIncon, HeaderArrowLeft } from "../icon/svg";
import BaseText from "../text";
import { useNavigation } from "@react-navigation/native";
import { useTheme, useWindowsChange } from "../../utils/hook";

interface HeaderProps {
  title: string
  hiddenLine?: boolean
  hiddenBack?: boolean
  hideStatusBar?: boolean
  isWhite?: boolean
  rightBtn?: React.ReactNode
  isCloseIcon?: boolean
  backEvent?: () => void
}
export const Header: FC<HeaderProps> = ({ title, hiddenLine, hiddenBack, hideStatusBar, isWhite, rightBtn, isCloseIcon, backEvent }) => {
  const navigate = useNavigation()
  const { themeConfig } = useTheme()
  const { safeArea } = useWindowsChange()
  const style = StyleSheet.create({
    main: {
      height: 56,
      flexDirection: 'row',
      alignItems: 'center',
      borderBottomWidth: hiddenLine ? 0 : 1,
      borderBottomColor: themeConfig.black10,
    },
    btn: {
      alignItems: 'center',
      justifyContent: 'center',
      height: 50,
      width: 50,
    },
    title: {
      flex: 1,
      fontSize: 18,
      color: isWhite ? '#fff' : '#000',
      textAlign: 'center',
    }
  })
  return <View>
    {hideStatusBar ? null : <View style={{ height: Platform.select({ ios: safeArea.top, android: StatusBar.currentHeight }) }} />}
    <View style={style.main}>
      {hiddenBack ? <View style={style.btn} /> : <TouchableOpacity activeOpacity={0.8} style={style.btn} onPress={() => { backEvent ? backEvent() : navigate.goBack() }}>
        {isCloseIcon ? <CloseWithoutBgIncon size={24} fill={isWhite ? themeConfig.whiteColor : themeConfig.black50} /> : <HeaderArrowLeft size={24} fill={isWhite ? themeConfig.whiteColor : themeConfig.black50} />}
      </TouchableOpacity>}
      <BaseText numberOfLines={1} fontWeight='semiBold' style={style.title}>{title}</BaseText>
      {rightBtn ? rightBtn : <View style={style.btn} />}
    </View>
  </View>
}

interface SlideHeaderProps {
  title: string
  rightBtn?: React.ReactNode
  leftBtn?: React.ReactNode
  mainNode?: React.ReactNode
  hiddenLine?: boolean
}
export const SlideHeader: FC<SlideHeaderProps> = ({ title, rightBtn, leftBtn, mainNode, hiddenLine }) => {
  const { themeConfig } = useTheme()
  const style = StyleSheet.create({
    main: {
      height: 56,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    btn: {
      height: 56,
      width: 56,
    },
    title: {
      flex: 1,
      fontSize: 18,
      color: themeConfig.titleColor,
      textAlign: 'center',
    }
  })
  return <View style={{ borderBottomColor: themeConfig.black10, borderBottomWidth: hiddenLine ? 0 : 1 }}>
    <View style={{ height: 20, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: 44, height: 4, backgroundColor: themeConfig.black30, borderRadius: 2 }} />
    </View>
    {mainNode ? mainNode : <View style={style.main}>
      {leftBtn ? leftBtn : <View style={style.btn} />}
      <BaseText numberOfLines={1} fontWeight={600} style={style.title}>
        {title}
      </BaseText>
      {rightBtn ? rightBtn : <View style={style.btn} />}
    </View>}
  </View>
}