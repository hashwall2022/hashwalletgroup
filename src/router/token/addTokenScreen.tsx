import { StackScreenProps } from "@react-navigation/stack"
import { RootStackParamList } from ".."
import { ActivityIndicator, StyleSheet, TextInput, TouchableOpacity, View } from "react-native"
import BaseText from "../../components/text"
import { FC, useRef, useState } from "react"
import { useKeyboard, useTheme } from "../../utils/hook"
import { SlideHeader } from "../../components/header"
import { DismissableScrollView } from "../../components/fix/dismissableView"
import { MyTextInput } from "../../components/textInput"
import axios from "axios"
import { TokenConfig } from "../../interface"
import { assetsService } from "../../service"

const axiosInstance = axios.create({
  timeout: 20000,
  baseURL: 'https://dev-omega-one.vercel.app/api/v1/',
})
type AddTokenScreenProps = StackScreenProps<RootStackParamList, 'AddTokenScreen'>
export const AddTokenScreen: FC<AddTokenScreenProps> = ({ navigation, route }) => {
  const { themeConfig } = useTheme()
  const { keyboardHeight } = useKeyboard()
  const { parentID, callback, type, item, rpc, } = route.params
  const [name, setName] = useState(item?.tokenAddress || '0x1f9840a85d5af5bf1d1762f925bdaddc4201f984')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [token, setToken] = useState<TokenConfig | null>(item || null)
  // 如果是 item ，并且 item.id 包含 custom 的话，那么就是删除
  const isCustom = item?.id.includes('custom')
  const btnDisabled = item ? !isCustom : name === ''
  const abortControllerRef = useRef(new AbortController())
  const textInputNameRef = useRef<TextInput>(null)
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
    iteDescriptionError: {
      fontSize: 16,
      lineHeight: 21,
      backgroundColor: themeConfig.errorColor30,
      padding: 10,
      borderRadius: 5,
      color: themeConfig.errorColor,
      marginTop: 10,
    },
    itemInputText: {
      flex: 1,
      height: 65,
      fontSize: 16,
      paddingHorizontal: 16,
      color: themeConfig.titleColor,
      textAlignVertical: 'top'
    },
    btn: {
      marginBottom: 30,
      marginTop: 30,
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
    rowLine: {
      flexDirection: 'row',
    },
    rowLine2: {
      flexDirection: 'row',
      borderTopColor: themeConfig.black10,
      borderTopWidth: 1,
      marginTop: 10,
      paddingTop: 10
    },
    rowLineTitle: {
      color: themeConfig.titleColor,
      fontSize: 16
    },
    rowLineDesc: {
      color: themeConfig.titleColor, fontSize: 16, marginLeft: 10, flex: 1, textAlign: 'right'
    }
  })
  const handlePress = async () => {
    if (btnDisabled) return
    if (item) {
      setLoading(true)
      try {
        assetsService.deleteCustomToken(item.id)
      } catch (error: any) {
        setError(error.message)
      }
      finally {
        setLoading(false)
        callback && callback()
        navigation.goBack()
      }
      return
    }
    if (name === '') return
    const tokenAddress = name
    setLoading(true)
    try {
      let url = ''
      switch (type) {
        case 'evm':
          url = `tokenInfo?chainType=EVM&rpcURL=${encodeURIComponent(rpc!)}&tokenAddress=${tokenAddress}`
          break
        case 'tron':
          url = `tokenInfo?chainType=TRON&&tokenAddress=${tokenAddress}`
          break;
        case 'sol':
          url = `tokenInfo?chainType=SOL&&tokenAddress=${tokenAddress}`
          break;
      }
      const response = await axiosInstance.get(url, { signal: abortControllerRef.current.signal })
      if (response.status !== 200) throw new Error('Invalid response')
      if (response.data.data) {
        const { name, symbol, decimals } = response.data.data
        const ts = Date.now()
        const obj = {
          id: `custom-${ts}`,
          icon: 'https://raw.githubusercontent.com/amazingCoding/web3Config/master/app_icon/eth.png?raw=true',
          name: symbol,
          symbol,
          desc: name,
          decimals,
          tokenAddress,
        }
        setToken(obj)
      }

    } catch (error: any) {
      setError(error.message)
    }
    finally {
      setLoading(false)
    }
  }
  const handleCancel = async () => {
    setError('')
    setName('')
    setToken(null)
  }
  const handleAdd = async () => {
    try {
      if (token) assetsService.addCustomToken(token, parentID)
      callback && callback()
      navigation.goBack()
    } catch (error: any) {
      setError(error.message)
    }
  }
  return <View style={{ flex: 1, backgroundColor: themeConfig.bgColor }}>
    <SlideHeader title={item ? item.name : 'Custom Token'} />
    <DismissableScrollView style={{ flex: 1, paddingHorizontal: 24 }}>
      <View style={style.item}>
        <BaseText fontWeight={600} style={style.itemTitle}>Token Contract Address</BaseText>
        <MyTextInput
          disabled={item ? true : false}
          getRef={textInputNameRef}
          returnKeyType="done"
          multiline={true}
          onSubmitEditing={handlePress}
          selectionColor={themeConfig.mainBgColor}
          style={style.itemInputText}
          value={name}
          placeholder="Enter token contract address"
          onChangeText={setName}
        />
      </View>
      {
        error ? <BaseText style={style.iteDescriptionError}>{error}</BaseText> : null
      }
      {token ? <View style={{ marginTop: 20, borderWidth: 1, borderColor: themeConfig.black30, borderRadius: 12, padding: 20 }}>
        <View style={style.rowLine}>
          <BaseText fontWeight={600} style={style.rowLineTitle}>Name:</BaseText>
          <BaseText style={style.rowLineDesc}>{token.desc}</BaseText>
        </View>
        <View style={style.rowLine2}>
          <BaseText fontWeight={600} style={style.rowLineTitle}>Symbol:</BaseText>
          <BaseText style={style.rowLineDesc}>{token.symbol}</BaseText>
        </View>
        <View style={style.rowLine2}>
          <BaseText fontWeight={600} style={style.rowLineTitle}>Decimals:</BaseText>
          <BaseText style={style.rowLineDesc}>{token.decimals}</BaseText>
        </View>
      </View> : null}
      {token && !item ? <View style={style.rowLine}>
        <TouchableOpacity style={{ ...style.btn, flex: 1, backgroundColor: themeConfig.grayColor }} activeOpacity={btnDisabled ? 0.5 : 0.8} onPress={handleCancel}>
          <BaseText fontWeight={400} style={style.btnText}>Cancel</BaseText>
        </TouchableOpacity>
        <View style={{ width: 20 }} />
        <TouchableOpacity style={{ ...style.btn, flex: 1 }} activeOpacity={btnDisabled ? 0.5 : 0.8} onPress={handleAdd}>
          <BaseText fontWeight={400} style={style.btnText}>Add</BaseText>
        </TouchableOpacity>
      </View> : <TouchableOpacity style={{
        ...style.btn, backgroundColor: item ? themeConfig.errorColor : themeConfig.mainBgColor
      }} activeOpacity={btnDisabled ? 0.5 : 0.8} onPress={handlePress}>
        {loading ? <ActivityIndicator color={themeConfig.titleColor} /> : <BaseText fontWeight={400} style={style.btnText}>{
          item ? 'Delete' : 'Submit'
        }</BaseText>}
      </TouchableOpacity>}
    </DismissableScrollView>
    <View style={{ height: keyboardHeight }} />
  </View>
}