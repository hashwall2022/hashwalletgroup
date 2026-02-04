import { StackScreenProps } from "@react-navigation/stack"
import { RootStackParamList } from ".."
import { ScrollView, StyleSheet, TextInput, TouchableOpacity, View } from "react-native"
import BaseText from "../../components/text"
import { FC, useRef, useState } from "react"
import { useKeyboard, useSleep, useTheme } from "../../utils/hook"
import { SlideHeader } from "../../components/header"
import { DismissableScrollView } from "../../components/fix/dismissableView"
import { MyTextInput } from "../../components/textInput"
import { DelIcon } from "../../components/icon/svg"
import { contactService } from '../../service'
import { Contact } from "../../interface"

type AddContactScreenProps = StackScreenProps<RootStackParamList, 'AddContactScreen'>
export const AddContactScreen: FC<AddContactScreenProps> = ({ navigation, route }) => {
  const { themeConfig } = useTheme()
  const scrollViewRef = useRef<ScrollView | null>(null)
  const { keyboardHeight } = useKeyboard()
  const [name, setName] = useState(route.params.item?.name || '')
  const [address, setAddress] = useState(route.params.item?.address || '')
  const [memo, setMemo] = useState(route.params.item?.memo || '')
  const btnDisabled = false
  const viewRefs = useRef<Map<string, any>>(new Map())
  const textInputNameRef = useRef<TextInput>(null)
  const textInputAddressRef = useRef<TextInput>(null)
  const textInputMemoRef = useRef<TextInput>(null)
  const { sleep } = useSleep()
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
    itemInputTextName: {
      flex: 1,
      height: 56,
      fontSize: 16,
      paddingHorizontal: 16,
      color: themeConfig.titleColor,
    },
    itemInputText: {
      flex: 1,
      height: 60,
      fontSize: 16,
      paddingHorizontal: 16,
      color: themeConfig.titleColor,
      textAlignVertical: 'top'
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
  })
  const scrollToView = (id: string) => {
    const viewRef = viewRefs.current.get(id)
    if (viewRef && scrollViewRef.current) {
      viewRef.measureLayout(
        scrollViewRef.current.getInnerViewNode(),
        (x: number, y: number) => {
          scrollViewRef.current?.scrollTo({ x: 0, y, animated: true });
        }
      );
    }
  }
  const handlePress = async () => {
    let _contact: Contact[] = []
    try {
      const res = await contactService.readContact()
      _contact = res
    } catch (error) {
    }
    try {
      if (route.params.item) {
        const index = _contact.findIndex((item) => item.address === route.params.item?.address)
        _contact[index] = { name, memo, address }
        await contactService.saveContact([..._contact])
      } else {
        await contactService.saveContact([..._contact, { name, memo, address }])
      }
    } catch (error) {
      console.log('save', error)
    }
    navigation.goBack()
    route.params.callback && route.params.callback()
  }
  const handleDelete = async () => {
    let _contact: Contact[] = []
    try {
      const res = await contactService.readContact()
      _contact = res
    } catch (error) {
      console.log('get', error)
    }
    try {
      const index = _contact.findIndex((item) => item.address === route.params.item?.address)
      _contact.splice(index, 1)
      await contactService.saveContact([..._contact])
    } catch (error) {
      console.log('save', error)
    }
    navigation.goBack()
    route.params.callback && route.params.callback()
  }
  return <View style={{ flex: 1, backgroundColor: themeConfig.bgColor }}>
    <SlideHeader
      rightBtn={<TouchableOpacity activeOpacity={0.6} style={{ width: 56, height: 56, alignItems: 'center', justifyContent: 'center' }} onPress={handleDelete}>
        <DelIcon size={24} fill={themeConfig.errorColor} />
      </TouchableOpacity>}
      title={route.params.item ? 'Edit Contact' : 'Add Contact'} />
    <DismissableScrollView style={{ flex: 1, paddingHorizontal: 24 }} getRef={(ref: any) => scrollViewRef.current = ref} >
      <View style={style.item} ref={(ref) => viewRefs.current.set('name', ref)}>
        <BaseText fontWeight={600} style={style.itemTitle}>Name</BaseText>
        <MyTextInput
          getRef={textInputNameRef}
          returnKeyType="next"
          // onFocus={() => scrollToView('name')}
          onSubmitEditing={() => textInputAddressRef.current?.focus()}
          selectionColor={themeConfig.mainBgColor}
          style={style.itemInputTextName}
          value={name}
          placeholder="Enter name"
          onChangeText={setName}
        />
      </View>
      <View style={style.item} ref={(ref) => viewRefs.current.set('address', ref)}>
        <BaseText fontWeight={600} style={style.itemTitle}>Address</BaseText>
        <MyTextInput
          getRef={textInputAddressRef}
          returnKeyType="next"
          multiline={true}
          onSubmitEditing={() => textInputMemoRef.current?.focus()}
          selectionColor={themeConfig.mainBgColor}
          style={style.itemInputText}
          value={address}
          placeholder="Enter address"
          onChangeText={setAddress}
        />
      </View>
      <View style={style.item} ref={(ref) => viewRefs.current.set('name', ref)}>
        <BaseText fontWeight={600} style={style.itemTitle}>Memo</BaseText>
        <MyTextInput
          getRef={textInputMemoRef}
          returnKeyType="done"
          onFocus={async () => {
            await sleep(150)
            scrollViewRef.current?.scrollToEnd({ animated: true })
          }}
          onSubmitEditing={handlePress}
          selectionColor={themeConfig.mainBgColor}
          style={style.itemInputTextName}
          value={memo}
          placeholder="Enter memo"
          onChangeText={setMemo}
        />
      </View>
      <TouchableOpacity style={style.btn} activeOpacity={btnDisabled ? 0.5 : 0.8} onPress={handlePress}>
        <BaseText fontWeight={400} style={style.btnText}>{route.params.item ? 'Edit' : 'Add'}</BaseText>
      </TouchableOpacity>
    </DismissableScrollView>
    <View style={{ height: keyboardHeight }} />
  </View>
}