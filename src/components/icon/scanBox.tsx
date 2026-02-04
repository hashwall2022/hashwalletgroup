import { FC } from "react";
import { Circle, Defs, G, LinearGradient, Mask, Path, RadialGradient, Rect, Stop, Svg } from "react-native-svg";
import { useTheme, useWindowsChange } from "../../utils/hook";
import { Platform, StatusBar } from "react-native";

interface ScanBoxProps {

}
export const ScanBox: FC<ScanBoxProps> = () => {
  const { width, height } = useWindowsChange()
  const { themeConfig } = useTheme()
  // 圆角大小
  const borderRadius = 16;
  // 镂空矩形的宽度和高度
  const cutoutWidth = width - 100
  const cutoutHeight = cutoutWidth
  return (
    <Svg height={height} width={width} viewBox={`0 0 ${width} ${height}`}>
      <Defs>
        <Mask id="mask" x="0" y="0" height={height} width={width}>
          <Rect height={height} width={width} fill="#fff" />
          <Rect
            x={(width - cutoutWidth) / 2}
            y={(height - cutoutHeight) / 2}
            width={cutoutWidth}
            height={cutoutHeight}
            rx={borderRadius}
            ry={borderRadius}
            fill="black"
          />
        </Mask>
      </Defs>
      <Rect
        height={height}
        width={width}
        fill={themeConfig.black70}
        mask="url(#mask)"
      />
    </Svg>
  )
}

interface IntersectProps {
  fill?: string
}
export const Intersect: FC<IntersectProps> = ({ fill = '#12DFC0' }) => {
  return <Svg width="36" height="36" viewBox="0 0 36 36">
    <Path fillRule="evenodd" clipRule="evenodd" d="M6 36V16C6 10.4771 10.4772 6 16 6H36V0H16C7.16344 0 0 7.16345 0 16V36H6Z" fill={fill} />
  </Svg>
}

export const GroupIcon: FC = () => {
  const size = useWindowsChange()
  // FIX 安卓上渲染这些 SVG 长度会有问题，因此不需要减去 100
  const width = Platform.OS === 'ios' ? size.width - 100 : size.width
  const height = width * 81 / 278
  return <Svg width={width} height={height} viewBox="0 0 278 81">
    <G opacity="0.5">
      <Rect y="1" width={width} height="80" fill="url(#paint0_linear_237_683)" />
      <Rect width={width} height="1" transform="matrix(1 0 0 -1 0 1)" fill="#12DFC0" />
    </G>
    <Mask id="mask0_237_683" maskUnits="userSpaceOnUse" x="0" y="0" width={width} height="3">
      <Rect y="0.259766" width={width} height="1.82192" fill="url(#paint1_linear_237_683)" />
    </Mask>
    <G mask="url(#mask0_237_683)">
      <Rect y="0.259766" width={width} height="4.55479" fill="url(#paint2_radial_237_683)" />
    </G>
    <G opacity="0.3">
      <Rect y="0.259766" width={width} height="18.7397" fill="url(#paint3_linear_237_683)" />
    </G>
    <Defs>
      <LinearGradient id="paint0_linear_237_683" x1="149.072" y1="1" x2="149.072" y2="81" gradientUnits="userSpaceOnUse">
        <Stop stopColor="#12DFC0" />
        <Stop offset="1" stopColor="#12DFC0" stopOpacity="0" />
      </LinearGradient>
      <LinearGradient id="paint1_linear_237_683" x1="119.866" y1="0.259766" x2="119.866" y2="2.08168" gradientUnits="userSpaceOnUse">
        <Stop stopColor="#12DFC0" />
        <Stop offset="1" stopColor="#12DFC0" stopOpacity="0" />
      </LinearGradient>
      <RadialGradient id="paint2_radial_237_683" cx="0" cy="0" r="1" gradientTransform="translate(137.312 0.259766) scale(140.688 76.0569)">
        <Stop stopColor="#12DFC0" />
        <Stop offset="1" stopColor="#12DFC0" stopOpacity="0" />
      </RadialGradient>
      <LinearGradient id="paint3_linear_237_683" x1="149.072" y1="0.259766" x2="149.072" y2="18.9995" gradientUnits="userSpaceOnUse">
        <Stop stopColor="#12DFC0" />
        <Stop offset="1" stopColor="#12DFC0" stopOpacity="0" />
      </LinearGradient>
    </Defs>
  </Svg>

}