import { StackScreenProps } from "@react-navigation/stack"
import { RootStackParamList } from ".."
import { ActivityIndicator, Animated, FlatList, Image, Platform, ScrollView, StatusBar, StyleSheet, TouchableHighlight, TouchableOpacity, View } from "react-native"
import BaseText from "../../components/text"
import { FC, useMemo, useRef, useState } from "react"
import { useGlobalConfig, useSleep, useStatusBar, useTheme, useToast, useWallet, useWindowsChange } from "../../utils/hook"
import { AddIcon, ArrowRightIcon, HomeLogoIcon, HomeMenuIcon, HomeReceiveIcon, HomeTransferIcon, ScanIcon } from "../../components/icon/svg"
import { checkBio, formatNumber } from "../../utils/helper"
import { useBalances } from '../../utils/web3hook'
import { walletService } from "../../service"
import { Asset } from "../../interface"
import { RefreshControl } from "react-native-gesture-handler"

type WalletHomeScreenProps = StackScreenProps<RootStackParamList, 'WalletHomeScreen'>
export const WalletHomeScreen: FC<WalletHomeScreenProps> = ({ navigation, route }) => {
  // const [community, setCommunity] = useState({
  //   name: 'Hash Wallet',
  //   color: '#12DFC0',
  // })
  const { themeConfig } = useTheme()
  const { safeArea, width } = useWindowsChange()
  const { wallet, changeWallet } = useWallet()
  const { globalConfig, setBiometric, setGlobalPassword } = useGlobalConfig()
  const errAnimation = useRef(new Animated.Value(0)).current
  const showApplyCard = false
  useStatusBar('dark', '#ffffff', 'dark')
  const { sleep } = useSleep()
  const headerList = [
    {
      name: 'Transfer',
      icon: <HomeTransferIcon size={24} fill={themeConfig.titleColor} />,
      // route: 'SelectAssetScreen',
      onPress: () => {
        // if (!globalConfig.isCreateGlobalPassword) {
        //   startErrAnimation()
        //   return
        // }
        navigation.navigate('SelectNetworkScreen', { type: 'send' })
      }
    },
    {
      name: 'Receive',
      icon: <HomeReceiveIcon size={24} fill={themeConfig.titleColor} />,
      // route: 'ReceiveScreen',
      onPress: () => {
        // if (!globalConfig.isCreateGlobalPassword) {
        //   startErrAnimation()
        //   return
        // }
        navigation.navigate('SelectNetworkScreen', { type: 'receive' })
      }
    },
    {
      name: 'Scan',
      icon: <ScanIcon size={24} fill={themeConfig.titleColor} />,
      route: 'ScanScreen',
      onPress: () => {
        // if (!globalConfig.isCreateGlobalPassword) {
        //   startErrAnimation()
        //   return
        // }
        navigation.navigate('ScanScreen', {
          callback: async (data: any) => { }
        })
      }
    },
    // {
    //   name: 'History',
    //   icon: <HomeHistoryIcon size={24} fill={themeConfig.titleColor} />,
    //   route: 'HistoryListScreen'
    // }
  ]
  const { assets, loading, allBalances, fetchBalancesAgain, error } = useBalances()
  // const [list, setList] = useState<Asset[]>(assetsService.getHomeAssets())
  const style = StyleSheet.create({
    mainBg: {
      backgroundColor: themeConfig.bgColor,
      flex: 1
    },
    header: {
      height: 48,
      marginBottom: 8,
      flexDirection: 'row',
      alignItems: 'center',
      marginHorizontal: 20,
    },
    headerBtn: {
      width: 40,
      height: 56,
      justifyContent: 'center',
      alignItems: 'flex-end',
    },
    card: {
      width: width - 40 - (showApplyCard ? 20 : 0),
      marginLeft: 20,
      // height: 206,
      paddingBottom: 20,
      backgroundColor: themeConfig.mainBgColor,
      // backgroundColor: community.color,
      borderRadius: 8,
      overflow: 'hidden',
    },
    cardTitleBox: {
      marginHorizontal: 20,
      marginTop: 18,
      flexDirection: 'row',
      alignItems: 'center',
    },
    cardTitle: {
      fontSize: 20,
      color: themeConfig.titleColor,
      marginHorizontal: 20,
      marginTop: 18
    },
    cardLine: {
      marginRight: 20,
      flexDirection: 'row',
      marginTop: 4,
    },
    cardDesc: {
      fontSize: 11,
      color: themeConfig.black50,
      marginLeft: 20,
      marginRight: 4,
    },
    cardBalance: {
      marginVertical: 3,
      color: themeConfig.titleColor,
      marginHorizontal: 20,
      fontSize: 40,
    },
    headerBanner: {
      height: 66,
      backgroundColor: themeConfig.bgColor,
      borderRadius: 8,
      marginHorizontal: 12,
      marginTop: 9,
      flexDirection: 'row',
    },
    logoIcon: {
      position: 'absolute',
      right: 0,
      top: 0,
    },
    leftBtn: {
      height: 36,
      // marginRight: 20,
      paddingHorizontal: 12,
      justifyContent: 'center',
      borderRadius: 10,
      backgroundColor: themeConfig.f5Color,
      flexDirection: 'row',
      alignItems: 'center',
    },
    leftIcon: {
      marginLeft: 4,
      // transform: [{ rotate: '90deg' }],
    },
    assetList: {
      flexDirection: 'row',
      alignItems: 'center',
      marginHorizontal: 20,
      justifyContent: 'space-between',
      marginTop: 21,
      marginBottom: 10,
    },
    assetListTitle: {
      fontSize: 24,
      color: themeConfig.titleColor,
    },
    assetListBtn: {
      borderRadius: 10,
      paddingHorizontal: 12,
      paddingVertical: 5,
      backgroundColor: themeConfig.f5Color,
      justifyContent: 'center',
      alignItems: 'center',
    },
    walletWarnBox: {
      paddingVertical: 10,
      borderRadius: 8,
      marginHorizontal: 20,
      paddingHorizontal: 12,
      marginBottom: 15,
      backgroundColor: themeConfig.warningColor,
      alignItems: 'center',
      flexDirection: 'row'
    },
    walletErrorBox: {
      paddingVertical: 10,
      borderRadius: 8,
      marginHorizontal: 20,
      paddingHorizontal: 12,
      marginBottom: 15,
      backgroundColor: themeConfig.errorColor,
      alignItems: 'center',
      flexDirection: 'row'
    },
  })
  const startErrAnimation = () => {
    return new Promise<void>((resolve) => {
      const duration = 100
      const useNativeDriver = true
      const toRightValue = 15
      const oneCycle = Animated.sequence([
        Animated.timing(errAnimation, { toValue: toRightValue, duration, useNativeDriver }),
        Animated.timing(errAnimation, { toValue: 0, duration, useNativeDriver }),
      ]);
      Animated.loop(oneCycle, { iterations: 2 }).start(() => resolve())
    })
  }
  const handleMenu = () => {
    navigation.navigate('WalletSettingScreen', {
      backup: async () => {
        await sleep(250)
        if (!globalConfig.isCreateGlobalPassword) {
          startErrAnimation()
          return
        }
        handleToBackUp()
      },
      switchWallet: async () => {
        await sleep(250)
        navigation.navigate('WalletListScreen')
      },
      deleteWallet: async () => {
        await sleep(250)
        if (!globalConfig.isCreateGlobalPassword) {
          startErrAnimation()
          return
        }
        navigation.navigate('AlertScreen', {
          title: 'Delete Wallet',
          content: 'Are you sure you want to delete this wallet?',
          showCancel: true,
          onConfirm: async () => {
            await sleep(250)
            checkBio(navigation, false, async () => {
              if (wallet) {
                await walletService.delWallet(wallet, async (isLast) => {
                  if (isLast) {
                    setBiometric(false)
                    setGlobalPassword(null)
                    navigation.reset({ index: 0, routes: [{ name: 'StartScreen' }] })
                  }
                  else {
                    const wallets = await walletService.getAllWallets()
                    if (wallets && wallets.length > 0) {
                      const wallet = wallets.find(item => item.isSelect)
                      if (wallet) changeWallet(wallet)
                    }
                  }

                })
                // navigation.goBack()
              }
            }, true)
          }
        })
      }
    })
  }
  const handleToBackUp = () => {
    checkBio(navigation, globalConfig.isOpenBiometric, async () => {
      if (wallet) {
        const res = await walletService.getWalletPrivateKey(wallet)
        if (res) navigation.navigate('BackUpScreen', { mnemonic: res.mnemonic, privateKey: res.privateKey })
      }
    })
  }
  // const handleSelectNetWork = () => navigation.navigate('SelectNetworkScreen', {
  //   callback: async () => {
  //   }
  // })
  const handleAddToken = () => navigation.navigate('ConfigNetworkScreen')
  const handleToSetPasscode = () => navigation.navigate('SetLockScreen', {})
  const handleTestBackUp = () => handleToBackUp()
  const renderWarnBox = () => {
    if (!globalConfig.isCreateGlobalPassword) return <Animated.View style={{ transform: [{ translateX: errAnimation }] }}>
      <TouchableOpacity activeOpacity={0.7} style={style.walletWarnBox} onPress={handleToSetPasscode}>
        <BaseText style={{ color: themeConfig.whiteColor, fontSize: 14, flex: 1 }}>You need to set a passcode</BaseText>
        <ArrowRightIcon size={20} fill={themeConfig.whiteColor} />
      </TouchableOpacity>
    </Animated.View>
    if (!wallet?.lastBackUpTime) return <TouchableOpacity activeOpacity={0.7} style={style.walletWarnBox} onPress={handleTestBackUp}>
      <BaseText style={{ color: themeConfig.whiteColor, fontSize: 14, flex: 1 }}>You need to backup your wallet</BaseText>
      <ArrowRightIcon size={20} fill={themeConfig.whiteColor} />
    </TouchableOpacity>
    return null
  }
  return <View style={style.mainBg}>
    <View style={{ height: Platform.select({ ios: safeArea.top > 0 ? safeArea.top : 10, android: StatusBar.currentHeight }) }} />
    <View style={style.header}>
      <TouchableOpacity style={style.leftBtn} onPress={() => navigation.navigate('WalletListScreen')}>
        <HomeMenuIcon size={16} fill={themeConfig.titleColor} />
      </TouchableOpacity>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Image source={require('../../assets/logo.png')} />
      </View>
      <View style={{ width: 36 }}></View>
    </View>
    {renderWarnBox()}
    <FlatList
      data={assets}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={() => fetchBalancesAgain()} />}
      keyExtractor={(item, index) => index.toString()}
      ListHeaderComponent={<>
        <ScrollView pagingEnabled={true} horizontal={true} showsHorizontalScrollIndicator={false} scrollEnabled={showApplyCard}>
          <View style={style.card}>
            <View style={style.logoIcon}><HomeLogoIcon width={96} height={151} /></View>
            {/* <View style={{ marginTop:18 }} /> */}
            <BaseText fontWeight='bold' style={style.cardTitle}>{wallet?.name}</BaseText>
            {/* <View style={style.cardTitleBox}>
              <BaseText fontWeight='bold' style={style.cardTitle}>{wallet?.name}</BaseText>
              <View style={style.leftIcon}>
                <ArrowRightIcon size={20} fill={themeConfig.titleColor} />
              </View>
            </View> */}
            {/* <BaseText fontWeight='bold' style={style.cardDesc}>{wallet?.address}</BaseText> */}
            <BaseText style={style.cardBalance}>$ {formatNumber(allBalances)}</BaseText>
            <View style={style.headerBanner}>
              {headerList.map((item, index) => <TouchableOpacity activeOpacity={0.6} key={index} style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }} onPress={item.onPress || (() => navigation.navigate(item.route as any))}>
                {item.icon}
                <BaseText style={{ color: themeConfig.titleColor, fontSize: 12, marginTop: 4 }}>{item.name}</BaseText>
              </TouchableOpacity>)}
            </View>
            <OpacityMenu onPress={handleMenu} />
          </View>
          {showApplyCard ? <TouchableOpacity activeOpacity={0.8} style={[style.card, { marginRight: 20 }]} onPress={() => navigation.navigate('CreatecerditCardScreen')}>
            <View style={style.logoIcon}>
              <HomeLogoIcon width={96} height={151} />
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginHorizontal: 20, marginTop: 24 }}>
              <BaseText fontWeight='bold' style={{ fontSize: 20, marginRight: 3 }}>Apply Cerdit Card</BaseText>
              <ArrowRightIcon size={24} fill={themeConfig.titleColor} />
            </View>
            <View style={{ flex: 1 }} />
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', marginHorizontal: 20 }}>
              <Image source={require('../../assets/visa.png')} style={{ height: 20, width: 64 }} />
              <Image source={require('../../assets/master.png')} style={{ height: 20, width: 34, marginLeft: 10 }} />
            </View>
          </TouchableOpacity> : null}
        </ScrollView>
        <View style={style.assetList}>
          <BaseText fontWeight='semiBold' style={style.assetListTitle}>Assets</BaseText>
          <TouchableOpacity style={style.assetListBtn} onPress={handleAddToken}>
            {/* <AddIcon size={24} fill={themeConfig.titleColor} /> */}
            <BaseText fontWeight='semiBold' style={style.assetListBtn}>Manage</BaseText>
          </TouchableOpacity>
        </View>
        {error ? <View style={style.walletErrorBox}>
          <BaseText style={{ color: themeConfig.whiteColor, fontSize: 14, flex: 1 }}>{error}</BaseText>
        </View> : null}
      </>}
      ListFooterComponent={<View style={{ height: safeArea.bottom + 20 }} />}
      ListEmptyComponent={<View style={{ height: 200, justifyContent: 'center', alignItems: 'center' }}>
        <BaseText style={{ color: themeConfig.black50, fontSize: 22 }}>No assets</BaseText>
      </View>}
      // ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: themeConfig.black10, marginHorizontal: 20 }} />}
      renderItem={({ item, index }) => <AssetsItem item={item} isLastChild={index === assets.length - 1} />}
    />
  </View>
}
export const OpacityMenu: FC<{ onPress: () => void }> = ({ onPress }) => {
  return <TouchableOpacity style={{ width: 40, height: 40, position: 'absolute', right: 0, top: 0, justifyContent: 'center', alignItems: 'center' }} onPress={onPress}>
    <View style={{ width: 20, height: 20, backgroundColor: 'rgba(0,0,0,0.3)', borderRadius: 10, justifyContent: 'center', alignItems: 'center', flexDirection: 'row' }}>
      {[1, 2, 3].map((item, index) => <View key={index} style={{
        width: 3, height: 3, backgroundColor: 'white', borderRadius: 2,
        marginRight: index === 2 ? 0 : 2
      }}></View>)}
    </View>
  </TouchableOpacity>
}
export const AssetsItem: FC<{ item: Asset, isLastChild?: boolean }> = ({ item, isLastChild }) => {
  const { themeConfig } = useTheme()
  const hasToken = item.tokenAddress && item.tokenAddress.length > 0 ? true : false
  const image = useMemo(() => <Image source={{ uri: item.icon! }} style={{
    ...(hasToken ? {} : {
      backgroundColor: themeConfig.f5Color,
      borderWidth: 1,
      borderColor: themeConfig.f5Color,
      borderRadius: 20,
      overflow: 'hidden'
    }),
    width: 40, height: 40
  }} />, [item])
  const desc = item.desc !== '' ? item.desc : item.name
  return <>
    <TouchableHighlight
      onPress={() => {
        //navigation.navigate('TransferScreen', { ...assets[index], rpcUrl: 'https://mainnet.infura.io/v3/6035fbd61b81404db12eb24a2d1b0547' })
      }}
      underlayColor={themeConfig.black10}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        height: 70,
        paddingLeft: hasToken ? 60 : 20,
        paddingRight: 20,
        backgroundColor: themeConfig.bgColor
      }}>
      <>
        {image}
        <View style={{ flex: 1, justifyContent: 'center', marginLeft: 12 }}>
          <BaseText fontWeight='semiBold' style={{ color: themeConfig.titleColor, fontSize: 16 }}>{item.symbol}</BaseText>
          {desc && desc !== '' ? <BaseText style={{ color: themeConfig.black50, fontSize: 12, marginTop: 2 }}>{desc}</BaseText> : null}
        </View>
        {item.loading ?
          <View style={{ justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size='small' color={themeConfig.titleColor} />
          </View> :
          <View>
            <BaseText fontWeight='medium' style={{ color: themeConfig.titleColor, fontSize: 16, textAlign: 'right' }}>{item.balance}</BaseText>
            <BaseText fontWeight='regular' style={{ color: themeConfig.black50, fontSize: 12, textAlign: 'right', marginTop: 4 }}>${formatNumber(item.usd)}</BaseText>
          </View>}
      </>
    </TouchableHighlight>
    {isLastChild ? null : <View style={{
      height: 1,
      backgroundColor: themeConfig.d9Color,
      marginLeft: item.isLastChild ? 20 : (hasToken ? 60 : (item.hasChild ? 60 : 20)),
      marginRight: 20
    }} />}
    {
      item.hasChild ? <View style={{
        position: 'absolute',
        height: 16,
        width: 2,
        backgroundColor: themeConfig.d9Color,
        left: 39,
        bottom: 0
      }} /> : null
    }
    {
      hasToken ? <View style={{
        width: 20,
        height: 71,
        position: 'absolute',
        left: 39,
      }}>
        <View style={{
          position: 'absolute',
          height: item.isLastChild ? 36 : 71,
          width: 2,
          backgroundColor: themeConfig.d9Color,
          left: 0,
          top: 0
        }} />
        <View style={{
          position: 'absolute',
          height: 2,
          width: 12,
          backgroundColor: themeConfig.d9Color,
          left: 0,
          top: 34
        }} />
      </View> : null
    }
  </>
}