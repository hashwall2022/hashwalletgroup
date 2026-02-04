// import { Theme } from "../store/theme"
import HashTheme from "./hash.json"
import HashDarkTheme from "./hashDark.json"
export const getTheme = (theme: any) => {
  if (theme === 'HashWallet') return HashTheme
  if (theme === 'HashDark') return HashDarkTheme
  return HashTheme
}