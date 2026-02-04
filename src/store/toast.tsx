import * as React from "react"
export type ToastType = 'error' | 'success' | 'load' | null
export interface ToastStateBase {
  content: string,
  state: 0 | 1 | 2
  type: ToastType
}
export interface ToastState {
  toastState: ToastStateBase
  setToast: React.Dispatch<React.SetStateAction<ToastStateBase>>,
}
const TOAST_DEF_STATE: ToastState = {
  toastState: {
    content: '',
    type: null,
    state: 0
  },
  setToast: () => { },
}
export const ToastContext = React.createContext(TOAST_DEF_STATE)