import * as React from "react"
import { Asset, WalletETH } from "../interface"

type ChangeWallet = (wallet: WalletETH | null) => void

interface WalletContextValue {
  wallet: WalletETH | null,
  changeWallet: ChangeWallet
}
const WALLET_DEF_STATE: WalletContextValue = {
  wallet: null,
  changeWallet: () => { },
}
export const WalletContext = React.createContext(WALLET_DEF_STATE)