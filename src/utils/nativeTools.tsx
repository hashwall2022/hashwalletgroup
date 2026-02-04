import { NativeModules, Platform } from 'react-native'


interface BiometricsProps {
  title?: string
  subtitle?: string
  negativeButtonText?: string
  requireConfirmation?: boolean
}
interface Transaction {
  chainId: number
  to: string
  value: string
  data: string

  gas?: string
  gasPrice?: string
  maxFeePerGas?: string
  maxPriorityFeePerGas?: string
}
interface WalletAddress{
  address: string
  btcAddress: string
  btcAddressP2pKh: string
  btcAddressP2sh: string
  tronAddress: string
  solAddress: string
}
export interface GenerateETHWallet extends WalletAddress{
  mnemonic?: string
  // 需要记录私钥的类型
  privateKey?: string
  privateKeyType?: 'eth' | 'btc' | 'tron' | 'sol' | string
}
interface ToolsManager {
  // IOS 
  getSafeArea: () => Promise<{ top: number, bottom: number }>
  authenticateWithFaceID: (reason: string) => Promise<boolean>
  impactIOS: (type: 'light' | 'medium' | 'heavy' | 'soft' | 'rigid') => void
  // android
  authenticateWithBiometrics: (props: BiometricsProps) => Promise<boolean>
  impactAndroid: (type: 'tick' | 'click' | 'heavyClick' | 'doubleClick') => void
  // COMMON
  impactType: (type: 'success' | 'warning' | 'error') => void
  getLang: () => Promise<string>
  hideSplashScreen: () => void
  getVersion: () => Promise<string>
  getBioType: () => Promise<number> // 0 无生物识别 1 TouchID 2 FaceID 
  impact: () => void
  selectQRImage: () => Promise<string>
  savePassword: (password: string, accountName: string, serviceName: string) => Promise<boolean>
  getPassword: (accountName: string, serviceName: string) => Promise<string>
  
  generateETHWallet: () => Promise<GenerateETHWallet>
  generateETHWalletByPrivateKey: (privateKey: string,type:string) => Promise<GenerateETHWallet>
  generateETHWalletByMnemonic: (mnemonic: string) => Promise<GenerateETHWallet>
  signETHTransaction: (privateKey: string, to: string, value: string, gas: string, gasPrice: string, nonce: string, data: string) => Promise<string>

  writeJsonToFile: (json: string, name: string) => Promise<boolean>
  readJsonFromFile: (name: string) => Promise<string>
  getWalletFiles: () => Promise<string[]>
  deleteFile: (name: string) => Promise<boolean>
  // deleteWalletFiles: (address: string) => Promise<string>

  copyText: (text: string) => Promise<boolean>
}
let toolsManager: ToolsManager | null = null
try {
  toolsManager = NativeModules.ToolsManager
} catch (error) {
}

export const authenticate = async (props: BiometricsProps) => {
  if (Platform.OS === 'ios') return toolsManager?.authenticateWithFaceID(props.title || '')
  return toolsManager?.authenticateWithBiometrics(props)
}

export default toolsManager