import { FC, LegacyRef, useEffect, useState } from "react";
import { Platform, TextInput, TextInputProps, View } from "react-native";
import { useI18n, useTheme } from "../../utils/hook";
import { TouchableOpacity } from "react-native-gesture-handler";
import { InputEyeIcon, InputNoEyeIcon } from "../icon/svg";

interface MyTextInputProps extends TextInputProps {
  isPassword?: boolean
  containerStyle?: any
  leftIcon?: any
  rightIcon?: any
  getRef?: LegacyRef<TextInput> | undefined;
  disabled?: boolean
}
export const MyTextInput: FC<MyTextInputProps> = (props) => {
  const { textMap } = useI18n()
  const { themeConfig } = useTheme()
  const [isFocus, setIsFocus] = useState(false)
  const [eyeOpen, setEyeOpen] = useState(false)
  const handleFocus = (e: any) => {
    if (props.onFocus) { props.onFocus(e) }
    setIsFocus(true)
  }
  const handleBlur = (e: any) => {
    if (props.onBlur) { props.onBlur(e) }
    setIsFocus(false)
  }
  return <View style={{
    backgroundColor: themeConfig.f5Color,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: isFocus ? themeConfig.mainBgColor : themeConfig.f5Color,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: props.multiline ? (Platform.OS === 'ios' ? 16 : 8) : 0,
    ...props.containerStyle
  }}>
    {props.leftIcon ? props.leftIcon : null}
    <TextInput
      ref={props.getRef}
      importantForAutofill='no'
      autoCapitalize='none'
      autoComplete='off'
      autoCorrect={false}
      secureTextEntry={props.isPassword && !eyeOpen}
      onFocus={handleFocus}
      onBlur={handleBlur}
      {...(props as any)}

      placeholder={textMap(props.placeholder!)}
      placeholderTextColor={themeConfig.black30}
    />
    {props.isPassword ? <TouchableOpacity style={{ width: 56, height: 56, alignItems: 'center', justifyContent: 'center' }} onPress={() => setEyeOpen(!eyeOpen)}>
      {eyeOpen ? <InputEyeIcon size={20} fill={themeConfig.black30} /> : <InputNoEyeIcon size={20} fill={themeConfig.black30} />}
    </TouchableOpacity> : null}
    {props.rightIcon ? props.rightIcon : null}
  </View >
}