import { FC, useEffect, useState } from "react";
import { Platform, StatusBar, View } from "react-native";
import toolsManager from "../../utils/nativeTools";
import { useWindowsChange } from "../../utils/hook";

interface MySafeAreaViewProps {
  backgroundColor?: string
  children?: React.ReactNode
}
export const MySafeAreaView: FC<MySafeAreaViewProps> = ({ children, backgroundColor }) => {
  const { safeArea } = useWindowsChange()
  return <View style={{
    flex: 1,
    paddingBottom: 0,
    paddingHorizontal: 0,
    backgroundColor
  }}>
    <View style={{
      backgroundColor: backgroundColor || '#fff',
      height: Platform.select({
        ios: safeArea.top,
        android: StatusBar.currentHeight,
      }),
    }}></View>
    {children}
  </View>
}