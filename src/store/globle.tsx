import * as React from "react"

export interface GlobalConfig {
  isAgreePrivacyPolicy: boolean
  isCreateGlobalPassword: boolean
  isOpenBiometric: boolean
}
interface GlobalContextValue {
  config: GlobalConfig
  agreePolicy: () => Promise<void>
  setBiometric: (isOpen: boolean) => Promise<void>
  setGlobalPassword: (password: string | null) => Promise<void>
}
const Global_DEF_STATE: GlobalContextValue = {
  config: {
    isAgreePrivacyPolicy: false,
    isCreateGlobalPassword: false,
    isOpenBiometric: false,
  },
  setBiometric: async () => { },
  agreePolicy: async () => { },
  setGlobalPassword: async () => { },
}
export const GlobalContext = React.createContext(Global_DEF_STATE)
