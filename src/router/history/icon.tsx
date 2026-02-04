import { FC } from "react"
import { View } from "react-native"
import { useTheme } from "../../utils/hook"
import { HomeReceiveIcon, HomeTransferIcon } from "../../components/icon/svg"


interface IconProps {
  isTransfer: boolean
  size: number
  iconSize: number
}
export const Icon: FC<IconProps> = ({ isTransfer, size, iconSize }) => {
  const { themeConfig } = useTheme()
  const bgColor = isTransfer ? themeConfig.pinkColor : themeConfig.greenColor
  return <View style={{ backgroundColor: bgColor, width: size, height: size, borderRadius: size * 0.5, alignItems: 'center', justifyContent: 'center' }}>
    {isTransfer ? <HomeTransferIcon size={iconSize} fill={themeConfig.titleColor} /> : <HomeReceiveIcon size={iconSize} fill={themeConfig.titleColor} />}
  </View>
}