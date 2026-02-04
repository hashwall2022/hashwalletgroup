import { FC } from "react"
import { Image, View, ViewStyle } from "react-native"
import BaseText from "../text"
import { useTheme } from "../../utils/hook"


interface NullViewProps {
  containerStyle?: ViewStyle
}
export const NullView: FC<NullViewProps> = ({ containerStyle }) => {
  const { themeConfig } = useTheme()
  return <View style={{ flex: 1, alignItems: 'center', ...containerStyle }}>
    <Image source={require('../../assets/no_data.png')} />
    <BaseText fontWeight={600} style={{ color: themeConfig.titleColor, fontSize: 18, marginTop: 8 }}>No data</BaseText>
  </View>
}

export const StartView: FC<NullViewProps> = () => {
  return <View style={{ flex: 1, alignItems: 'center', backgroundColor: "#fff", justifyContent: 'center' }}>
    <Image source={require('../../assets/startLogo.png')} />
  </View>
}