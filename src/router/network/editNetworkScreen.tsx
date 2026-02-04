import { StackScreenProps } from "@react-navigation/stack"
import { RootStackParamList } from ".."
import { ScrollView, StyleSheet, TextInput, TouchableOpacity, View } from "react-native"
import BaseText from "../../components/text"
import { FC, useRef, useState } from "react"
import { useKeyboard, useTheme } from "../../utils/hook"
import { SlideHeader } from "../../components/header"
import { MyTextInput } from "../../components/textInput"
import { DismissableScrollView } from "../../components/fix/dismissableView"


type EditNetworkScreenProps = StackScreenProps<RootStackParamList, 'EditNetworkScreen'>
export const EditNetworkScreen: FC<EditNetworkScreenProps> = ({ navigation, route }) => {
  const { themeConfig } = useTheme()
  const { item } = route.params
  const [name, setName] = useState('')
  const [rpc, setRpc] = useState('')
  const [chainId, setChainId] = useState('')
  const [symbol, setSymbol] = useState('')
  const [scanBlock, setScanBlock] = useState('')
  const { keyboardHeight } = useKeyboard()
  const textInputNameRef = useRef<TextInput>(null)
  const textInputRpcRef = useRef<TextInput>(null)
  const textInputChainIdRef = useRef<TextInput>(null)
  const textInputSymbolRef = useRef<TextInput>(null)
  const textInputScanBlockRef = useRef<TextInput>(null)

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
  const handlePress = () => {
  }
  return <View style={{ flex: 1, backgroundColor: themeConfig.bgColor }}>
    <SlideHeader title={item ? 'Edit Network' : 'Add Network'} />
    <DismissableScrollView
      style={{ flex: 1, paddingHorizontal: 24 }}
      getRef={(ref: any) => {
        scrollViewRef.current = ref
      }}
    >
      <View style={style.item} ref={(ref) => viewRefs.current.set('name', ref)}>
        <BaseText fontWeight={600} style={style.itemTitle}>Network Name</BaseText>
        <MyTextInput
          getRef={textInputNameRef}
          returnKeyType="next"
          onFocus={() => scrollToView('name')}
          onSubmitEditing={() => textInputRpcRef.current?.focus()}
          selectionColor={themeConfig.mainBgColor}
          style={style.itemInputText}
          value={name}
          placeholder="Enter network name"
          onChangeText={setName}
        />
      </View>
      <View style={style.item} ref={(ref) => viewRefs.current.set('rpc', ref)}>
        <BaseText fontWeight={600} style={style.itemTitle}>RPC URL</BaseText>
        <MyTextInput
          getRef={textInputRpcRef}
          returnKeyType="next"
          keyboardType="url"
          onFocus={() => scrollToView('rpc')}
          onSubmitEditing={() => textInputChainIdRef.current?.focus()}
          selectionColor={themeConfig.mainBgColor}
          style={style.itemInputText}
          value={rpc}
          placeholder="Enter RPC URL"
          onChangeText={setRpc}
        />
      </View>
      <View style={style.item} ref={(ref) => viewRefs.current.set('chainId', ref)}>
        <BaseText fontWeight={600} style={style.itemTitle}>Chain ID</BaseText>
        <MyTextInput
          getRef={textInputChainIdRef}
          returnKeyType="next"
          keyboardType="number-pad"
          onFocus={() => scrollToView('chainId')}
          onSubmitEditing={() => textInputSymbolRef.current?.focus()}
          selectionColor={themeConfig.mainBgColor}
          style={style.itemInputText}
          value={chainId}
          placeholder="Enter chain ID"
          onChangeText={setChainId}
        />
      </View>
      <View style={style.item} ref={(ref) => viewRefs.current.set('symbol', ref)}>
        <BaseText fontWeight={600} style={style.itemTitle}>Symbol</BaseText>
        <MyTextInput
          getRef={textInputSymbolRef}
          returnKeyType="next"
          onFocus={() => scrollToView('symbol')}
          onSubmitEditing={() => textInputScanBlockRef.current?.focus()}
          selectionColor={themeConfig.mainBgColor}
          style={style.itemInputText}
          value={symbol}
          placeholder="Optional"
          onChangeText={setSymbol}
        />
      </View>
      <View style={style.item} ref={(ref) => viewRefs.current.set('scanBlock', ref)}>
        <BaseText fontWeight={600} style={style.itemTitle}>Block Explorer URL</BaseText>
        <MyTextInput
          getRef={textInputScanBlockRef}
          returnKeyType="done"
          keyboardType="url"
          onFocus={() => {
            setTimeout(() => {
              scrollViewRef.current?.scrollToEnd({ animated: true })
            }, 400)
          }}
          selectionColor={themeConfig.mainBgColor}
          style={style.itemInputText}
          value={scanBlock}
          placeholder="Optional"
          onChangeText={setScanBlock}
        />
      </View>
      <BaseText fontWeight={600} style={style.iteDescription}>* Make sure to configure trusted third-party RPC endpoints</BaseText>
      <TouchableOpacity style={style.btn} activeOpacity={btnDisabled ? 0.5 : 0.8} onPress={handlePress}>
        <BaseText fontWeight={400} style={style.btnText}>Add</BaseText>
      </TouchableOpacity>
    </DismissableScrollView>
    <View style={{ height: keyboardHeight }} />
  </View>
}