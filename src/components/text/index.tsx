import { Children, FC } from "react"
import { Text, TextProps, TextStyle } from "react-native"
import { useI18n } from "../../utils/hook"
import { I18n } from "../../i18n"

interface BaseTextProps extends TextProps {
  fontWeight?: 'thin' | 'extraLight' | 'light' | 'regular' | 'medium' | 'semiBold' | 'bold' | 'extraBold' | 'black' | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900
  isItalic?: boolean
}
const BaseText: FC<BaseTextProps> = (props) => {
  const { lang } = useI18n()
  const textMap = I18n(lang)
  let fontFamily = 'Urbanist-Regular'
  switch (props.fontWeight) {
    case 'thin':
    case 100:
      fontFamily = props.isItalic ? 'Urbanist-ThinItalic' : 'Urbanist-Thin'
      break;
    case 'extraLight':
    case 200:
      fontFamily = props.isItalic ? 'Urbanist-ExtraLightItalic' : 'Urbanist-ExtraLight'
      break;
    case 'light':
    case 300:
      fontFamily = props.isItalic ? 'Urbanist-LightItalic' : 'Urbanist-Light'
      break;
    case 'regular':
    case 400:
      fontFamily = props.isItalic ? 'Urbanist-Italic' : 'Urbanist-Regular'
      break;
    case 'medium':
    case 500:
      fontFamily = props.isItalic ? 'Urbanist-MediumItalic' : 'Urbanist-Medium'
      break;
    case 'semiBold':
    case 600:
      fontFamily = props.isItalic ? 'Urbanist-SemiBoldItalic' : 'Urbanist-SemiBold'
      break;
    case 'bold':
    case 700:
      fontFamily = props.isItalic ? 'Urbanist-BoldItalic' : 'Urbanist-Bold'
      break;
    case 'extraBold':
    case 800:
      fontFamily = props.isItalic ? 'Urbanist-ExtraBoldItalic' : 'Urbanist-ExtraBold'
      break;
    case 'black':
    case 900:
      fontFamily = props.isItalic ? 'Urbanist-BlackItalic' : 'Urbanist-Black'
      break;
    default:
      break;
  }
  return <Text
    {...props}
    style={{
      color: '#333',
      ...(typeof props.style === 'object' ? props.style : {}),
      fontFamily
    }}>{typeof props.children === 'string' ? textMap(props.children) : props.children}</Text>
}

export default BaseText