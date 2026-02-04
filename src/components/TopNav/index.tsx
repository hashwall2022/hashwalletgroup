import { FC, Fragment } from "react";
import {  StyleSheet, View } from "react-native";
import BaseText from "../../components/text";
import { useTheme } from "../../utils/hook";

interface TopNavProps {
  nav: number
  listLength: number
}
export const TopNav: FC<TopNavProps> = ({ nav, listLength }) => {
  const { themeConfig } = useTheme()
  const arr = Array.from({ length: listLength }, (v, i) => i + 1)
  const registerStyle = StyleSheet.create({
    main: {
      flexDirection: 'row',
      marginTop: 10,
      marginBottom: 10,
      alignItems: 'center',
    },
    numberBox: {
      width: 30,
      height: 30,
      backgroundColor: '#F2F2F2',
      borderRadius: 15,
      justifyContent: 'center',
      alignItems: 'center',
    },
    numberBoxText: {
      fontSize: 16
    }
  })
  return <View style={registerStyle.main}>
    {arr.map((item, index) => {
      const isActive = item <= nav
      const backgroundColor = isActive ? themeConfig.mainBgColor : themeConfig.f2Color
      const color = item <= nav ? themeConfig.titleColor : themeConfig.descColor
      const lineColor = item < nav ? themeConfig.mainBgColor : themeConfig.f2Color
      return <Fragment key={item}>
        <View style={[registerStyle.numberBox, { backgroundColor }]}>
          <BaseText fontWeight='bold' style={{ ...registerStyle.numberBoxText, color }}>{item}</BaseText>
        </View >
        {index !== arr.length - 1 ? <View style={{ flex: 1, height: 3, backgroundColor: lineColor }}></View> : null}
      </Fragment>
    })}
  </View >
}