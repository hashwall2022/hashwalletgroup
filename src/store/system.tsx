import * as React from "react"
export type Lang = 'en' | 'zh' | 'zh-hk'
export interface SystemConfig {
  lang: string
  isFirst: boolean
  theme: string
}
interface SystemContextValue {
  config: SystemConfig
  setConfig: (config: SystemConfig) => void
  
}
const GLOBLE_DEF_STATE: SystemContextValue = {
  config: {
    lang: 'en',
    isFirst: false,
    theme: 'HashWallet',
  },
  setConfig: () => { },
}
export const SystemConfigContext = React.createContext(GLOBLE_DEF_STATE)
