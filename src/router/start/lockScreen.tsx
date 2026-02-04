import { StackScreenProps } from "@react-navigation/stack";
import { FC } from "react";
import { RootStackParamList } from "..";
import { MySafeAreaView } from "../../components/mySafeAreaView";
import { useGlobalConfig, useStatusBar, useTheme } from "../../utils/hook";
import { Header } from "../../components/header";
import { PassCodePage } from "../../components/passCodePage";
import toolsManager from "../../utils/nativeTools";
import { AppInfo } from "../../appConfig";

type LockScreenProps = StackScreenProps<RootStackParamList, 'LockScreen'>
export const LockScreen: FC<LockScreenProps> = ({ navigation, route }) => {
  useStatusBar('dark', '#ffffff', 'dark')
  const { themeConfig } = useTheme()
  const { globalConfig } = useGlobalConfig()
  const handlePassCode = async (code: string) => {
    const p = await toolsManager?.getPassword(AppInfo.appName, "lockScreen")
    console.log('handlePassCode', p, code);
    if (p === code) return true
    return false
  }
  const handleResult = (isSuccess: boolean) => {
    // console.log('handleResult', isSuccess, route.params?.isNotFrist);

    if (isSuccess) {
      route.params?.callback && route.params?.callback()
      console.log(route.params?.noGoBack);

      if (route.params?.isNotFrist) {
        if (!route.params?.noGoBack) navigation.goBack()
      }
      else {
        navigation.reset({
          index: 0,
          routes: [{ name: 'MainScreen' }],
        })
      }
    }
  }
  return <MySafeAreaView backgroundColor={themeConfig.bgColor}>
    <Header title="" hiddenLine hideStatusBar hiddenBack={!route.params?.showBack} />
    <PassCodePage
      title="Enter your passcode"
      callback={handlePassCode}
      allDoneCallback={handleResult}
      disableBio={route.params?.disableBio}
      autoCheckBiometric={route.params ? (route.params?.autoUseBio !== undefined ? route.params?.autoUseBio : false) : true}
    />
  </MySafeAreaView >
}