import { StackScreenProps } from "@react-navigation/stack"
import { RootStackParamList } from ".."
import { ScrollView, StyleSheet, TextInput, TouchableOpacity, View } from "react-native"
import BaseText from "../../components/text"
import { FC, useRef, useState } from "react"
import { useKeyboard, useTheme, useWindowsChange } from "../../utils/hook"
import { SlideHeader } from "../../components/header"
import { MyTextInput } from "../../components/textInput"
import { DismissableScrollView } from "../../components/fix/dismissableView"
import { AddNoBorderIcon, ArrowRightIcon } from "../../components/icon/svg"


const typeMaps = {
  'DRIVER LICENSE': 'Driver License',
  'ID_CARD': 'ID Card',
  'PASSPORT': 'Passport'
}
type CreatecerditCardScreenProps = StackScreenProps<RootStackParamList, 'CreatecerditCardScreen'>
export const CreatecerditCardScreen: FC<CreatecerditCardScreenProps> = ({ navigation, route }) => {
  const { themeConfig } = useTheme()
  const { keyboardHeight } = useKeyboard()
  const { width } = useWindowsChange()
  // 文字输入
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [mobile, setMobile] = useState('')
  const [documentNo, setDocumentNo] = useState('')
  // 选择
  const [region, setRegion] = useState('')
  // 目前只有身份证,护照，驾驶证 DRIVER LICENSE,ID_CARD,PASSPORT
  const [documentType, setDocumentType] = useState<'DRIVER LICENSE' | 'ID_CARD' | 'PASSPORT'>('ID_CARD')
  const [birthday, setBirthday] = useState('')
  // 图片
  const [photos, setPhotos] = useState('')


  const textInputFirstNameRef = useRef<TextInput>(null)
  const textInputLastNameRef = useRef<TextInput>(null)
  const textInputEmailRef = useRef<TextInput>(null)
  const textInputMobileRef = useRef<TextInput>(null)
  const textInputDocumentNoRef = useRef<TextInput>(null)

  const viewRefs = useRef<Map<string, any>>(new Map())
  const scrollViewRef = useRef<ScrollView | null>(null)
  const btnDisabled = false
  const style = StyleSheet.create({
    title: {
      marginTop: 20,
      marginBottom: 5,
      fontSize: 25,
    },
    item: {
      marginTop: 16,
    },
    itemTitle: {
      fontSize: 14,
      lineHeight: 21,
      color: themeConfig.titleColor,
      marginBottom: 4,
    },
    iteDescription: {
      fontSize: 14,
      lineHeight: 21,
      color: themeConfig.errorColor,
      marginTop: 4,
    },
    itemInputText: {
      flex: 1,
      height: 56,
      fontSize: 16,
      paddingHorizontal: 16,
      color: themeConfig.titleColor,
    },
    btn: {
      marginBottom: 30,
      marginTop: 40,
      height: 56,
      borderRadius: 12,
      backgroundColor: themeConfig.mainBgColor,
      alignItems: "center",
      justifyContent: "center",
      opacity: btnDisabled ? 0.5 : 1
    },
    btnText: {
      fontSize: 16,
      color: themeConfig.titleColor
    },
    selectBox: {
      height: 56,
      borderRadius: 12,
      backgroundColor: themeConfig.f5Color,
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      flexDirection: 'row',
      alignItems: 'center'
    },
    photoBox: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginTop: 8
    },
    photoItem: {
      width: (width - 48 - 16) / 3,
      height: ((width - 48 - 16) / 3) * 1.5,
      borderRadius: 8,
      backgroundColor: themeConfig.f5Color,
      marginRight: 16,
      marginBottom: 16,
      justifyContent: 'center',
      alignItems: 'center'
    }
  })
  const scrollToView = (id: string) => {
    const viewRef = viewRefs.current.get(id)
    if (viewRef && scrollViewRef.current) {
      viewRef.measureLayout(
        scrollViewRef.current.getInnerViewNode(),
        (x: number, y: number) => scrollViewRef.current?.scrollTo({ x: 0, y: y + 20, animated: true })
      );
    }
  }
  const handlePress = () => {
  }
  const inputArrary = [{
    name: 'firstName',
    title: 'First Name',
    value: firstName,
    onChangeText: setFirstName,
    getRef: textInputFirstNameRef,
    onSubmitEditing: () => textInputLastNameRef.current?.focus(),
    onFocus: () => scrollToView('FirstName'), // 通过id滚动到指定位置
    placeholder: 'Enter first name'
  }, {
    name: 'lastName',
    title: 'Last Name',
    value: lastName,
    onChangeText: setLastName,
    getRef: textInputLastNameRef,
    onSubmitEditing: () => textInputEmailRef.current?.focus(),
    onFocus: () => scrollToView('LastName'),
    placeholder: 'Enter last name'
  }, {
    name: 'email',
    title: 'Email',
    value: email,
    onChangeText: setEmail,
    getRef: textInputEmailRef,
    onSubmitEditing: () => textInputMobileRef.current?.focus(),
    onFocus: () => scrollToView('email'),
    placeholder: 'Enter email'
  }, {
    name: 'mobile',
    title: 'Mobile',
    value: mobile,
    onChangeText: setMobile,
    getRef: textInputMobileRef,
    onSubmitEditing: () => textInputDocumentNoRef.current?.focus(),
    onFocus: () => scrollToView('mobile'),
    placeholder: 'Enter mobile number'
  }, {
    name: 'documentNo',
    // 身份证
    title: 'ID Card No',
    value: documentNo,
    onChangeText: setDocumentNo,
    getRef: textInputDocumentNoRef,
    onFocus: () => scrollViewRef.current?.scrollToEnd({ animated: true }),
    placeholder: 'Enter ID card number'

  }
  ]

  const selectArrary = [
    {
      title: 'Region',
      value: region,
      setValue: setRegion,
      placeholder: 'Select region'
    },
    {
      title: 'Document Type',
      value: typeMaps[documentType],
      setValue: setDocumentType,
      placeholder: 'Select document type'
    },
    {
      title: 'Birthday',
      value: birthday,
      setValue: setBirthday,
      placeholder: 'Select birthday'
    }
  ]
  return <View style={{ flex: 1, backgroundColor: themeConfig.bgColor }}>
    <SlideHeader title={'Apply for a credit card'} />
    <DismissableScrollView style={{ flex: 1, paddingHorizontal: 24 }} getRef={(ref: any) => scrollViewRef.current = ref}>
      {inputArrary.map((item, index) => <View style={style.item} ref={(ref) => viewRefs.current.set(item.name, ref)} key={index}>
        <BaseText fontWeight={600} style={style.itemTitle}>{item.title}</BaseText>
        <MyTextInput
          getRef={item.getRef}
          returnKeyType={index === inputArrary.length - 1 ? 'done' : 'next'}
          onFocus={item.onFocus}
          onSubmitEditing={item.onSubmitEditing}
          selectionColor={themeConfig.mainBgColor}
          style={style.itemInputText}
          value={item.value}
          placeholder={item.placeholder}
          onChangeText={item.onChangeText}
        />
      </View>)}
      {selectArrary.map((item, index) => <View style={style.item} key={index}>
        <BaseText fontWeight={600} style={style.itemTitle}>{item.title}</BaseText>
        <TouchableOpacity style={style.selectBox} activeOpacity={0.8} onPress={() => { }}>
          <BaseText fontWeight={400} style={{ fontSize: 16, color: themeConfig.titleColor, flex: 1 }}>{item.value}</BaseText>
          <ArrowRightIcon fill={themeConfig.titleColor} size={24} />
        </TouchableOpacity>
      </View>)}
      <View style={style.item}>
        <BaseText fontWeight={600} style={style.itemTitle}>Document Photos</BaseText>
        <View style={style.photoBox}>
          <TouchableOpacity style={style.photoItem} activeOpacity={0.8} onPress={() => { }}>
            <AddNoBorderIcon fill={themeConfig.titleColor} size={32} />
          </TouchableOpacity>
        </View>
      </View>

      {/* <BaseText fontWeight={600} style={style.iteDescription}>* Make sure to configure trusted third-party RPC endpoints</BaseText>  */}
      <TouchableOpacity style={style.btn} activeOpacity={btnDisabled ? 0.5 : 0.8} onPress={handlePress}>
        <BaseText fontWeight={400} style={style.btnText}>Apply</BaseText>
      </TouchableOpacity>
    </DismissableScrollView>
    <View style={{ height: keyboardHeight }} />
  </View>
}