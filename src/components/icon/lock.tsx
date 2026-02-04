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
  width?: number
  height?: number
  fill?: string
}

export const LockIcon: React.FC<IconProps> = ({ width, height, fill = '#000' }) => {
  return <Svg
    width={width || 73}
    height={height || 72}
    viewBox="0 0 73 72"
    fill="none"
  >
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M45.5 25.5V18C45.5 13.0294 41.4706 9 36.5 9C31.5294 9 27.5 13.0294 27.5 18V25.5H45.5ZM23 18V25.5H17C14.5147 25.5 12.5 27.5147 12.5 30V61.5C12.5 63.9853 14.5147 66 17 66H56C58.4853 66 60.5 63.9853 60.5 61.5V30C60.5 27.5147 58.4853 25.5 56 25.5H50V18C50 10.5442 43.9558 4.5 36.5 4.5C29.0442 4.5 23 10.5442 23 18ZM17 30H23.3864H49.6136H56V61.5H17V30ZM36.5 50.25C39.3995 50.25 41.75 47.8995 41.75 45C41.75 42.1005 39.3995 39.75 36.5 39.75C33.6005 39.75 31.25 42.1005 31.25 45C31.25 47.8995 33.6005 50.25 36.5 50.25Z" 
      fill={fill || "black"}
    />
  </Svg>

}