import { FC } from "react"
import { useTheme } from "../../utils/hook"
import { View } from "react-native"
import { InputSuccIcon } from "../icon/svg"
import BaseText from "../text"

interface IconTextProps {
  isActive: boolean
  title: string
  isRight?: boolean
}
export const IconText: FC<IconTextProps> = ({ isActive, title, isRight }) => {
  const { themeConfig } = useTheme()
  const color = isActive ? themeConfig.mainBgColor : themeConfig.black30
  return <View style={{ flexDirection: 'row', alignItems: 'center', height: 20, ...(isRight ? {} : { flex: 1 }) }}>
    <InputSuccIcon active={isActive} size={12} fill={color} />
    <BaseText fontWeight={400} style={{ fontSize: 14, color, marginLeft: 4 }}>{title}</BaseText>
  </View>
}