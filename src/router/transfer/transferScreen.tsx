import { StackScreenProps } from "@react-navigation/stack"
import { RootStackParamList } from ".."
import { ScrollView, StyleSheet, TextInput, TouchableOpacity, View } from "react-native"
import BaseText from "../../components/text"
import { FC, useEffect, useRef, useState } from "react"
import { MySafeAreaView } from "../../components/mySafeAreaView"
import { Header } from "../../components/header"
import { useKeyboard, useStatusBar, useTheme } from "../../utils/hook"
import { ArrowRightIcon, ScanIcon, SendHistoryIcon } from "../../components/icon/svg"
import { MyTextInput } from "../../components/textInput"
import { useEtherGas } from "../../utils/web3hook"
import { formatUnits, generateTransferData } from '../../utils/ethHelper'
import { useWallet } from '../../utils/hook'

type TransferScreenProps = StackScreenProps<RootStackParamList, 'TransferScreen'>
export const TransferScreen: FC<TransferScreenProps> = ({ navigation, route }) => {
  const { themeConfig } = useTheme()
  const handleScan = () => navigation.navigate('ScanScreen', { callback: () => { } })
  useStatusBar('dark', '#ffffff', 'dark')
  const scrollViewRef = useRef<ScrollView>(null)
  const viewRefs = useRef<Map<string, any>>(new Map())
  const textInputNameRef = useRef<TextInput>(null)
  const textInputAmountRef = useRef<TextInput>(null)
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')
  const { keyboardHeight } = useKeyboard()
  const { wallet } = useWallet()
  const btnDisabled = false
  const { icon, balance, rpcUrl } = route.params
  const tokenAddress = route.params.address
  const tokenName = route.params.name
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
    tokenBox: {
      height: 56,
      alignItems: 'center',
      justifyContent: 'center'
    },
    token: {
      marginRight: 16,
      flexDirection: 'row',
      backgroundColor: themeConfig.bgColor,
      paddingVertical: 6,
      paddingHorizontal: 12,
      borderRadius: 30,
      height: 32
    },
    tokenImage: {
      width: 20,
      height: 20,
      borderRadius: 10,
      backgroundColor: themeConfig.blackColor
    },
    tokenText: {
      marginLeft: 4,
      fontSize: 16,
      color: themeConfig.titleColor
    }
  })

  const { gas } = useEtherGas(rpcUrl)

  console.log(gas, 'gas')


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
  const handleSelectAddress = () => {
    navigation.navigate('SelectContactAndWalletScreen', { callback: (select: number) => { } })
  }
  const handleChangeAmount = (text: string) => {
    if (/^[0-9]*\.?[0-9]*$/.test(text)) {
      setAmount(text)
    }
  }
  const handlePress = () => {
    navigation.navigate('TransferConfirmScreen', {
      from: wallet?.address!,
      to: name,
      amount,
      gas,
      data: generateTransferData(name, amount)
    })
  }
  return <MySafeAreaView backgroundColor={themeConfig.bgColor}>
    <Header
      rightBtn={<TouchableOpacity style={{ height: 50, width: 50, alignItems: 'center', justifyContent: 'center' }} onPress={handleScan}>
        <ScanIcon size={24} fill={themeConfig.titleColor} />
      </TouchableOpacity>}
      title='Transfer' hideStatusBar />
    <ScrollView ref={scrollViewRef} contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 30 }}>
      <View style={style.item} ref={(ref) => viewRefs.current.set('name', ref)}>
        <BaseText fontWeight={600} style={style.itemTitle}>To</BaseText>
        <MyTextInput
          getRef={textInputNameRef}
          returnKeyType="next"
          rightIcon={
            <TouchableOpacity style={{ width: 56, height: 56, alignItems: 'center', justifyContent: 'center' }} onPress={handleSelectAddress}>
              <SendHistoryIcon size={20} fill={themeConfig.black50} />
            </TouchableOpacity>
          }
          onFocus={() => scrollToView('name')}
          onSubmitEditing={() => { }}
          selectionColor={themeConfig.mainBgColor}
          style={style.itemInputText}
          value={name}
          placeholder="Enter address"
          onChangeText={setName}
        />
      </View>
      <View style={{ ...style.item, marginTop: 0 }} ref={(ref) => viewRefs.current.set('amount', ref)}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 4 }}>
          <BaseText fontWeight={600} style={{ ...style.itemTitle, marginBottom: 0, marginTop: 12 }}>Amount</BaseText>
          <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', paddingRight: 16, paddingTop: 12 }} onPress={() => { }}>
            <BaseText style={{ fontSize: 12, color: themeConfig.black30, marginRight: 7 }}>{balance} {tokenName}</BaseText>
            <BaseText style={{ fontSize: 12, color: themeConfig.mainBgColor, }}>MAX</BaseText>
          </TouchableOpacity>
        </View>
        <MyTextInput
          getRef={textInputAmountRef}
          returnKeyType="done"
          keyboardType="decimal-pad"
          rightIcon={
            <View style={style.tokenBox} >
              <View style={style.token}>
                <View style={style.tokenImage} />
                <BaseText fontWeight={400} style={style.tokenText}>{tokenName}</BaseText>
                {/* <View style={{ transform: [{ rotate: '90deg' }] }}>
                  <ArrowRightIcon size={20} fill={themeConfig.black50} />
                </View> */}
              </View>
            </View>
          }
          onFocus={() => scrollToView('amount')}
          onSubmitEditing={() => { }}
          selectionColor={themeConfig.mainBgColor}
          style={style.itemInputText}
          value={amount}
          placeholder="Enter amount"
          onChangeText={handleChangeAmount}
        />
      </View>
      <View style={{ flexDirection: 'row', marginTop: 16, alignItems: 'center' }}>
        <BaseText fontWeight={500} style={{ fontSize: 14, color: themeConfig.black30 }}>Fee</BaseText>
        <BaseText fontWeight={600} style={{ fontSize: 14, color: themeConfig.titleColor, marginLeft: 5 }}>{formatUnits(gas, 6)} ETH</BaseText>
      </View>
      <TouchableOpacity style={style.btn} activeOpacity={btnDisabled ? 0.5 : 0.8} onPress={handlePress}>
        <BaseText fontWeight={400} style={style.btnText}>Continue</BaseText>
      </TouchableOpacity>
    </ScrollView>
    <View style={{ height: keyboardHeight }} />
  </MySafeAreaView>
}