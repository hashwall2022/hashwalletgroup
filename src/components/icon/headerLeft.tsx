import * as React from 'react'
import { View } from 'react-native'
import Svg, {
  Circle,
  ClipPath,
  Defs,
  G,
  Path,
  Polygon,
  Rect
} from 'react-native-svg'
interface IconProps {
  size?: number
  fill?: string
}

export const HearderLeftIcon: React.FC<IconProps> = ({ size, fill }) => {
  return <Svg
    width={size || 40}
    height={size || 40}
    viewBox="0 0 40 40"
    fill="none"
  >
    <Path
      d="M21.3 28.7C19.3 26.7 15.3 22.7 13.3 20.7C12.9 20.3 12.9 19.7 13.3 19.3C15.3 17.3 19.3 13.3 21.3 11.3C21.7 10.9 22.3 10.9 22.7 11.3C23.1 11.7 23.1 12.3 22.7 12.7C20.9 14.5 15.4 20 15.4 20C15.4 20 20.9 25.5 22.7 27.3C23.1 27.7 23.1 28.3 22.7 28.7C22.3 29.1 21.7 29.1 21.3 28.7Z"
      fill={fill || "#7B756B"}
    />
  </Svg>

}