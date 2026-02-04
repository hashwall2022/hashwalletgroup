import { CardStyleInterpolators, createStackNavigator, StackNavigationOptions, TransitionPresets } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native'
import { StartScreen } from './start/startScreen';
import { Dimensions, View } from 'react-native';
import { LockScreen } from './start/lockScreen';
import { StartWalletScreen } from './start/startWalletScreen';
import { SelectCreateWalletScreen } from './createAndImport/selectCreateWalletScreen';
import { ImportScreen } from './createAndImport/createAndImportScreen';
import { MainScreen } from './home/mainScreen';
import { BrowserSearchScreen } from './browser/browserSearchScreen';
import { HistoryListScreen, Transaction } from './history/historyListScreen';
import { HistoryDetailScreen } from './history/historyDetailScreen';
import { SelectNetworkScreen } from './network/selectNetworkScreen';
import { ConfigNetworkScreen } from './network/configNetworkScreen';
import { EditNetworkScreen } from './network/editNetworkScreen';
import { QuickAddNetworkScreen } from './network/quickAddNetworkScreen';
import { TokenListScreen } from './token/tokenListScreen';
import { ScanScreen } from './other/scanScreen';
import { AddTokenScreen } from './token/addTokenScreen';
import { ReceiveScreen } from './home/receiveScreen';
import { TransferScreen } from './transfer/transferScreen';
import { SecurityScreen } from './setting/securityScreen';
import { ContactScreen } from './contact/contactScreen';
import { WalletListScreen } from './setting/walletListScreen';
import { SelectAssetScreen } from './token/selectAssetScreen';
import { SelectContactAndWalletScreen } from './transfer/selectContactAndWalletScreen';
import { TransferConfirmScreen } from './transfer/transferConfirmScreen';
import { useGlobalConfig, useToast, useWallet } from '../utils/hook';
import Toast from '../components/pop/toast';
import { useMemo, useRef } from 'react';
import { AddContactScreen } from './contact/addContactScreen';
import { ContactDetailScreen } from './contact/contactDetailScreen';
import { AlertScreen } from './other/alertScreen';
import { CreatecerditCardScreen } from './cerditCard';
import { WebViewScreen } from './webview/webviewScreen';
import { SelectItem, SelectListScreen } from './other/selectListScreen';
import { WebviewMenuScreen } from './webview/webviewMenuScreen';
import { WalletSettingScreen } from './walletSetting/walletSettingScreen';
import { EditTextScreen } from './other/editTextScreen';
import { BackUpScreen } from './walletSetting/backUpScreen';
import { ReviewPolicyScreen } from './other/reviewPolicyScreen';
import { SetLockScreen } from './start/setLockScreen';
import { TestBackUpScreen } from './walletSetting/testBackUpScreen';
import { AssetConfig, TokenConfig } from '../interface';

export type RootStackParamList = {
  StartScreen: undefined
  MainScreen: undefined
  WalletHomeScreen: undefined
  ExchangeScreen: undefined
  ContactScreen: undefined
  BrowserScreen: undefined
  SettingScreen: undefined
  BrowserSearchScreen: undefined
  ChatScreen: undefined
  HistoryListScreen: undefined
  ConfigNetworkScreen: undefined
  AddTokenScreen: {
    callback: () => void
    parentID: string
    type: string
    rpc?: string
    item?:TokenConfig 
  }
  ReceiveScreen: {
    type: string
    address: string
    icon?: string
  }
  TransferScreen: {
    rpcUrl: string,
    icon: string
    name: string
    balance: string
    desc: string
    address?: string
  }
  SelectAssetScreen: {
    type: 'send' | 'receive'
  }
  SelectContactAndWalletScreen: {
    callback: (asset: any) => void
  }
  EditNetworkScreen: {
    // item?: CustomChain
  }
  QuickAddNetworkScreen: undefined
  SelectNetworkScreen: {
    type: 'send' | 'receive'
  }
  TokenListScreen: {
    item: AssetConfig
    callback: () => void
  }
  HistoryDetailScreen: {
    transaction: Transaction
  }
  LockScreen: {
    showBack?: boolean
    isNotFrist?: boolean
    disableBio?: boolean
    autoUseBio?: boolean
    callback?: () => void
    noGoBack?: boolean
  }
  StartWalletScreen: undefined
  SelectCreateWalletScreen: {
    createCallback?: () => void
  }
  ImportScreen: {
    type: 'mnemonic' | 'privateKey'
    createCallback?: () => void
  }
  ScanScreen: {
    callback: (isSuccess: boolean) => void
  }
  SecurityScreen: undefined
  WalletListScreen: undefined
  TransferConfirmScreen: {
    from: string
    to: string
    amount: string
    gas: string
    data: string
  }
  AddContactScreen: {
    item?: { name: string, address: string, memo: string }
    callback?: () => void
  }
  ContactDetailScreen: {
    item: { name: string, address: string, memo: string }
    callback?: () => void
  }
  CreatecerditCardScreen: undefined
  AlertScreen: {
    title: string
    content: string
    showCancel?: boolean
    canBgClose?: boolean
    onConfirm: () => void
  }
  EditTextScreen: {
    title: string
    content: string
    isMultiline?: boolean
    onConfirm: (text: string) => Promise<void>
  }
  WebViewScreen: {
    url: string
    title?: string
    showWallet?: boolean
  }
  SelectListScreen: {
    list: SelectItem[]
    selected: SelectItem
    callback: (item: SelectItem) => void
    needSearch?: boolean
    title: string
  }
  WebviewMenuScreen: {
    url: string
    callback?: (needReload: boolean) => void
    showWallet?: boolean
  }
  WalletSettingScreen: {
    switchWallet: () => void
    backup: () => void
    deleteWallet: () => void
  },
  BackUpScreen: {
    mnemonic?: string
    privateKey: string
  }
  ReviewPolicyScreen: undefined
  SetLockScreen: {
    hiddenBio?: boolean
  }
  TestBackUpScreen: {
    mnemonic: string
  }
}
const commonConfig: StackNavigationOptions = {
  cardStyle: { backgroundColor: '#FFFFFF' },
  gestureDirection: 'horizontal',
  cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
  presentation: 'transparentModal',
  headerShown: false
}
const Stack = createStackNavigator<RootStackParamList>()

export const IndexRouter = () => {
  const { wallet } = useWallet()
  const { globalConfig } = useGlobalConfig()
  const isFirst = useRef(true)
  const initialRouteName = useMemo(() => {
    if (globalConfig.isCreateGlobalPassword) {
      return 'LockScreen'
    }
    isFirst.current = false
    return wallet ? 'MainScreen' : 'StartScreen'
  }, [wallet, globalConfig])
  return <NavigationContainer>
    <Stack.Navigator initialRouteName={initialRouteName}>
      <Stack.Group screenOptions={commonConfig}>
        <Stack.Screen name="MainScreen" component={MainScreen} />
        <Stack.Screen name="HistoryListScreen" component={HistoryListScreen} />
        <Stack.Screen name="HistoryDetailScreen" component={HistoryDetailScreen} />
        <Stack.Screen name="StartScreen" component={StartScreen} />
        <Stack.Screen name="StartWalletScreen" component={StartWalletScreen} />
        <Stack.Screen name="ImportScreen" component={ImportScreen} />
        <Stack.Screen name="ReceiveScreen" component={ReceiveScreen} />
        <Stack.Screen name="TransferScreen" component={TransferScreen} />
        <Stack.Screen name="SecurityScreen" component={SecurityScreen} />
        <Stack.Screen name="ContactScreen" component={ContactScreen} />
        <Stack.Screen name="WalletListScreen" component={WalletListScreen} />
        <Stack.Screen name="SetLockScreen" component={SetLockScreen} />
        <Stack.Screen name="BackUpScreen" component={BackUpScreen} />
        <Stack.Screen name="TestBackUpScreen" component={TestBackUpScreen} />
        <Stack.Screen name="SelectAssetScreen" component={SelectAssetScreen} />
        <Stack.Screen name="SelectNetworkScreen" component={SelectNetworkScreen} />
      </Stack.Group>
      <Stack.Group screenOptions={{ headerShown: false, ...TransitionPresets.ModalSlideFromBottomIOS }}>
        <Stack.Screen name="LockScreen" component={LockScreen} />
        <Stack.Screen name="BrowserSearchScreen" component={BrowserSearchScreen} />
      </Stack.Group>
      <Stack.Group screenOptions={{ gestureResponseDistance: Dimensions.get('window').height, gestureEnabled: true, headerShown: false, ...TransitionPresets.ModalPresentationIOS }}>
        {/* 添加，管理，编辑 NetWork */}
        <Stack.Screen name="ConfigNetworkScreen" component={ConfigNetworkScreen} />
        <Stack.Screen name="EditNetworkScreen" component={EditNetworkScreen} />
        <Stack.Screen name="QuickAddNetworkScreen" component={QuickAddNetworkScreen} />
        {/* 添加，管理，编辑 Token */}
        <Stack.Screen name="TokenListScreen" component={TokenListScreen} />
        <Stack.Screen name="AddTokenScreen" component={AddTokenScreen} />
        {/* 选择钱包 */}
        <Stack.Screen name="SelectContactAndWalletScreen" component={SelectContactAndWalletScreen} />
        <Stack.Screen name="TransferConfirmScreen" component={TransferConfirmScreen} />
        {/* 联系人 */}
        <Stack.Screen name="AddContactScreen" component={AddContactScreen} />
        <Stack.Screen name="ContactDetailScreen" component={ContactDetailScreen} />
        {/* 信用卡 */}
        <Stack.Screen name="CreatecerditCardScreen" component={CreatecerditCardScreen} />
        {/* select list */}
        <Stack.Screen name="SelectListScreen" component={SelectListScreen} />
        {/* wallet setting */}
        <Stack.Screen name="WalletSettingScreen" component={WalletSettingScreen} />
      </Stack.Group>
      <Stack.Group screenOptions={{ headerShown: false, presentation: 'modal', ...TransitionPresets.ModalSlideFromBottomIOS }}>
        <Stack.Screen name="ScanScreen" component={ScanScreen} />
        <Stack.Screen name="WebViewScreen" component={WebViewScreen} />
      </Stack.Group>
      <Stack.Group screenOptions={{ headerShown: false, animationEnabled: false, presentation: 'transparentModal', }}>
        <Stack.Screen name="SelectCreateWalletScreen" component={SelectCreateWalletScreen} />
        <Stack.Screen name="ReviewPolicyScreen" component={ReviewPolicyScreen} />
        <Stack.Screen name="WebviewMenuScreen" component={WebviewMenuScreen} />
        <Stack.Screen name="AlertScreen" component={AlertScreen} />
        <Stack.Screen name="EditTextScreen" component={EditTextScreen} />
      </Stack.Group>
    </Stack.Navigator>
  </NavigationContainer>
}


export const Index = () => {
  const { toastState } = useToast()
  const main = useMemo(() => <IndexRouter />, [])
  return <View style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
    {main}
    {toastState.state > 0 ? <Toast /> : null}
  </View>
}