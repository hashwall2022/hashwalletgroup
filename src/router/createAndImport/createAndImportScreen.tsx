import { StackScreenProps } from "@react-navigation/stack";
import { FC, useMemo, useRef, useState } from "react";
import { RootStackParamList } from "..";
import { FlatList, Image, ScrollView, StyleSheet, TextInput, TouchableOpacity, View } from "react-native";
import { useKeyboard, useTheme, useToast, useWallet, useWindowsChange } from "../../utils/hook";
import { MyTextInput } from "../../components/textInput";
import BaseText from "../../components/text";
import { IconText } from "../../components/IconText";
import { walletService } from "../../service";
import bip39WordList from "../../assets/bip39.json";
import { Header } from "../../components/header";
import { AssetsService } from "../../service/AssetsService";
import { ArrowRightIcon } from "../../components/icon/svg";
type ImportScreenProps = StackScreenProps<RootStackParamList, 'ImportScreen'>
export const ImportScreen: FC<ImportScreenProps> = ({ navigation, route }) => {
  const { themeConfig } = useTheme()
  const { keyboardHeight } = useKeyboard()
  const { width } = useWindowsChange()
  const [hiddenLine, setHiddenLine] = useState(true)
  const { changeWallet } = useWallet()
  const [memo, setMemo] = useState('')
  const [privateKeyType, setPrivateKeyType] = useState('eth')
  const [bip39SelectList, setBip39SelectList] = useState<string[]>([])
  const btnDisabled = useMemo(() => {
    if (route.params.type === 'mnemonic') {
      return memo.trim().split(' ').filter((item) => item !== '').length !== 12 && memo.trim().split(' ').filter((item) => item !== '').length !== 24
    }
    return memo.trim().length !== 64 && memo.trim().length !== 66
  }, [memo, route.params.type])
  const { showToast, hideToast } = useToast()
  const menoRef = useRef<TextInput>(null)
  const loadingRef = useRef(false)
  const list = useMemo(() => {
    if (route.params.type !== 'mnemonic') {
      return AssetsService.PrivateKeyTypes.map((item) => {
        return {
          icon: <Image style={{ width: 30, height: 30, borderRadius: 15 }} source={{ uri: item.icon }} />,
          label: item.label,
          value: item.value
        }
      })
    }
    return []
  }, [route.params.type])
  const selectPrivateKeyType = useMemo(() => {
    return list.find((item) => item.value === privateKeyType)
  }, [list, privateKeyType])

  const style = StyleSheet.create({
    header: {
      height: 60,
      flexDirection: 'row',
      alignItems: 'center',
      borderBottomWidth: hiddenLine ? 0 : 1,
      borderBottomColor: themeConfig.black10,
    },
    btn: {
      alignItems: 'center',
      justifyContent: 'center',
      height: 60,
      width: 60,
    },
    continueBtn: {
      marginTop: 20,
      height: 56,
      borderRadius: 12,
      backgroundColor: themeConfig.mainBgColor,
      alignItems: "center",
      justifyContent: "center",
      opacity: 1
    },
    tipsBox: {
      flex: 1,
      flexDirection: 'row',
      marginTop: 12,
      justifyContent: 'flex-end',
    },
    item: {
      marginTop: 16,
    },
    itemTitle: {
      fontSize: 16,
      lineHeight: 21,
      color: themeConfig.titleColor,
      marginBottom: 10,
    },
    title: {
      marginTop: 20,
      marginBottom: 5,
      fontSize: 25,
    },
    itemInputText: {
      flex: 1,
      height: route.params.type === 'mnemonic' ? 140 : 110,
      fontSize: 16,
      paddingHorizontal: 16,
      color: themeConfig.titleColor,
      // fix android vertical align
      textAlignVertical: 'top'
    },
    btnText: {
      fontSize: 16,
      color: themeConfig.titleColor
    },
    menoTips: {
      position: 'absolute',
      bottom: keyboardHeight,
      left: 0,
      right: 0,
      height: 60,
      width,
      backgroundColor: themeConfig.bgColor,
      borderTopColor: themeConfig.black10,
      borderTopWidth: 1,
    }
  })
  const handlePress = async () => {
    if (loadingRef.current) return
    loadingRef.current = true
    showToast('Create', 'load', -1)
    try {
      if (route.params.type === 'mnemonic') {
        const res = await walletService.importWalletMnemonic(memo.trim())
        if (res) changeWallet(res)
      }
      else {
        console.log(privateKeyType);
        // return
        const res = await walletService.importWalletPrivateKey(memo.trim(), privateKeyType)
        if (res) changeWallet(res)
      }
      navigation.reset({ index: 0, routes: [{ name: 'MainScreen' }] })
      hideToast()
    }
    catch (error) {
      console.log(error);
      
      showToast('failed', 'error', 2)
      return
    }
    finally {
      loadingRef.current = false
    }
  }
  const changeMeno = (text: string) => {
    if (route.params.type === 'mnemonic') {
      setMemo(text)
      if (text === '') {
        setBip39SelectList([])
        return
      }
      const list = text.split(' ')
      // 获取最后一个单词
      const lastWord = list[list.length - 1]
      // 从 wordList 中找到匹配的单词
      const words = bip39WordList.filter((item) => item.startsWith(lastWord))
      setBip39SelectList(words)
    }
    else {
      setMemo(text)
    }
  }
  const handleSelectPrivateKeyType = () => {
    navigation.navigate('SelectListScreen', {
      title: 'Select Private Key Type',
      list,
      selected: {
        label: selectPrivateKeyType?.label || '',
        value: selectPrivateKeyType?.value || ''
      },
      needSearch: false,
      callback: (item) => {
        setPrivateKeyType(item.value as any)
      }
    })
  }
  const textNum = route.params.type === 'mnemonic' ? memo.trim().split(' ').filter((item) => item !== '').length : memo.trim().length
  return <View style={{ flex: 1 }}>
    <Header title='Import Wallet' />
    <View style={{ flex: 1, width }}>
      <ScrollView style={{ flex: 1, paddingHorizontal: 24 }} onScroll={(e) => setHiddenLine(e.nativeEvent.contentOffset.y <= 0)}
        scrollEventThrottle={16}>
        <View style={style.item}>
          {
            route.params.type === 'privateKey' ? <>
              <BaseText fontWeight={600} style={{ ...style.itemTitle, marginBottom: 0 }}>Select Private Key Type</BaseText>
              <TouchableOpacity style={{ paddingVertical: 16, flexDirection: 'row', alignItems: 'center', marginTop: 10 }} onPress={handleSelectPrivateKeyType}>
                {selectPrivateKeyType?.icon || <View style={{ width: 30, height: 30, borderRadius: 15 }} />}
                <BaseText fontWeight='bold' style={{ marginLeft: 12, color: themeConfig.titleColor, fontSize: 16 }}>{selectPrivateKeyType?.label}</BaseText>
                <View style={{ flex: 1 }} />
                <ArrowRightIcon size={24} fill={themeConfig.black30} />
              </TouchableOpacity>
              <View style={{ height: 1, backgroundColor: themeConfig.black10, marginBottom: 20 }} />
            </> : null
          }
          <BaseText fontWeight={600} style={style.itemTitle}>{route.params.type === 'mnemonic' ? 'Mnemonic' : 'Private Key'}</BaseText>
          <View>
            <MyTextInput
              getRef={menoRef}
              returnKeyType="next"
              onSubmitEditing={handlePress}
              selectionColor={themeConfig.mainBgColor}
              textContentType="newPassword"
              style={style.itemInputText}
              multiline={true}
              value={memo}
              placeholder={route.params.type === 'mnemonic' ? 'Please enter your mnemonic' : 'Please enter your private key'}
              onChangeText={changeMeno}
            />
            <View style={{
              position: 'absolute',
              right: 10,
              bottom: 10,
              backgroundColor: themeConfig.black30,
              borderRadius: 8,
              paddingVertical: 4,
              paddingHorizontal: 8,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <BaseText style={{ color: themeConfig.grayColor, fontSize: 12 }}>{
                route.params.type === 'mnemonic' ? `${textNum} ${textNum <= 1 ? 'word' : 'words'}` : `${textNum} ${textNum <= 1 ? 'character' : 'characters'}`
              }</BaseText>
            </View>
          </View>
          <View style={style.tipsBox}>
            <IconText isRight={true} title={route.params.type === 'mnemonic' ? '12 or 24 words' : '64 or 66 hex characters'} isActive={route.params.type === 'mnemonic' ? (textNum === 12 || textNum === 24) : (textNum === 64 || textNum === 66)} />
          </View>
        </View>
        <TouchableOpacity style={style.continueBtn} activeOpacity={btnDisabled ? 0.5 : 0.8} onPress={handlePress}>
          <BaseText fontWeight={400} style={style.btnText}>Continue</BaseText>
        </TouchableOpacity>
      </ScrollView>
    </View>
    <View style={{ height: keyboardHeight }} />
    {keyboardHeight > 0 && bip39SelectList.length > 0 ? <View style={style.menoTips}>
      <FlatList
        keyboardShouldPersistTaps="handled"
        horizontal={true}
        data={bip39SelectList}
        keyExtractor={(item) => item}
        ListFooterComponent={<View style={{ width: 16 }} />}
        renderItem={({ item }) => <TouchableOpacity onPress={() => {
          console.log(item);

          const list = memo.trim().split(' ')
          list[list.length - 1] = item
          setMemo(list.join(' ') + ' ')
          setBip39SelectList([])
          setTimeout(() => {
            menoRef.current?.focus()
          }, 100)
        }} style={{
          height: 42,
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 8,
          marginVertical: 9,
          marginLeft: 8,
          paddingHorizontal: 10,
          backgroundColor: themeConfig.d9Color,
        }}>
          <BaseText style={{ fontSize: 14 }}>{item}</BaseText>
        </TouchableOpacity>}
      />
    </View> : null}
  </View>
}
