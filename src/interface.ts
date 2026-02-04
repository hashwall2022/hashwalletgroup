
export interface Chain {
  name: string
  rpc: string
  chainId: number
  symbol: string
  explorer?: string
  icon?: string
  decimals: number
  coins?: Coin[]
}
export interface Coin {
  symbol: string
  chain: Chain
  decimals: number
  icon?: string
  address: string
  name: string
}

export interface WalletETH {
  index: number
  name: string
  address: string
  tronAddress: string
  btcAddress: string
  solAddress: string
  btcAddressP2pKh: string
  btcAddressP2sh: string
  isSelect?: boolean
  lastBackUpTime?: string

  walletType?: 'eth' | 'btc' | 'tron' | 'sol' | string
}

export interface TokenConfig {
  id: string
  icon: string | null
  name: string
  symbol: string
  desc: string
  decimals: number
  tokenAddress: string

  isSelect?: boolean
}
export interface AssetConfig {
  id:string
  type: 'btc' | 'evm' | 'tron' | 'sol'
  icon: string | null
  name: string
  symbol: string
  desc: string
  decimals: number
  rpcUrl: string
  scanUrl?: string
  chainId?: number
  tokens?: TokenConfig[]

  isSelect?: boolean
}

export interface Asset {
  type: 'btc' | 'evm' | 'tron' | 'sol'
  desc: string
  rpcUrl: string
  icon: string | null
  name: string
  symbol: string
  balance: string
  usd: string
  
  id: string
  ts?: number
  tokenAddress?: string
  hasChild?: boolean
  isLastChild?: boolean
  loading?: boolean
}


// 联系人
export interface Contact {
  name: string
  // chain: Chain
  address: string
  memo: string
}
