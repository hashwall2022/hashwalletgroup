import { BottomTabBarProps, createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StackScreenProps } from "@react-navigation/stack";
import { RootStackParamList } from "..";
import { FC, useMemo } from "react";
import { DeviceEventEmitter, StyleSheet, TouchableOpacity, View } from "react-native";
import BaseText from "../../components/text";
import { useTheme, useWindowsChange } from "../../utils/hook";
import { ChatScreen } from "./wallet";
import { BrowserIcon, ChatIcon, HomeIcon, SettingIcon } from "../../components/icon/svg";
import { WalletHomeScreen } from "./homeScreen";
import { SettingScreen } from "../setting/settingScreen";
import { BrowserScreen } from "../browser/browserScreen";

const Tab = createBottomTabNavigator<RootStackParamList>();
type MainScreenProps = StackScreenProps<RootStackParamList, 'MainScreen'>
interface ItemProps {
  name: 'WalletHomeScreen' | 'ExchangeScreen' | 'ContactScreen' | 'BrowserScreen' | 'SettingScreen' | 'ChatScreen'
  component: FC<any>
  label: string
  acviteIcon: JSX.Element
  icon: JSX.Element
}
export const MainScreen: FC<MainScreenProps> = (props) => {
  const { themeConfig } = useTheme()
  const list: ItemProps[] = useMemo(() => [
    {
      name: 'WalletHomeScreen',
      component: WalletHomeScreen,
      label: 'Home',
      acviteIcon: <HomeIcon size={24} isActived={true} fill={themeConfig.blackColor} />,
      icon: <HomeIcon size={24} isActived={false} fill={themeConfig.black50} />
    },
    // {
    //   name: 'ChatScreen',
    //   component: ChatScreen,
    //   label: 'Chat',
    //   acviteIcon: <ChatIcon size={24} fill={themeConfig.blackColor} />,
    //   icon: <ChatIcon size={24} fill={themeConfig.black50} />
    // },
    // {
    //   name: 'ContactScreen',
    //   component: ContactScreen,
    //   label: 'Contact',
    //   acviteIcon: <ContactIcon size={24} fill={themeConfig.blackColor} />,
    //   icon: <ContactIcon size={24} fill={themeConfig.black50} />
    // },
    {
      name: 'BrowserScreen',
      component: BrowserScreen,
      label: 'Browser',
      acviteIcon: <BrowserIcon size={24} fill={themeConfig.blackColor} />,
      icon: <BrowserIcon size={24} fill={themeConfig.black50} />
    },
    {
      name: 'SettingScreen',
      component: SettingScreen,
      label: 'Setting',
      acviteIcon: <SettingIcon size={24} fill={themeConfig.blackColor} />,
      icon: <SettingIcon size={24} fill={themeConfig.black50} />
    }
  ], [props])


  return <Tab.Navigator
    sceneContainerStyle={{ backgroundColor: "#FFFFFF" }}
    tabBar={props => <MyTabBar {...props} list={list} />}
    screenOptions={{ headerShown: false }}>
    {list.map((item, index) => <Tab.Screen key={index} name={item.name} component={item.component} />)}
  </Tab.Navigator>
}

interface MyBottomTabBarProps extends BottomTabBarProps {
  list: ItemProps[]
}
const MyTabBar: FC<MyBottomTabBarProps> = ({ state, navigation, list }) => {
  const { themeConfig } = useTheme()
  const { width, safeArea } = useWindowsChange()
  const labels = useMemo(() => list.map(item => item.label), [list])
  const style = StyleSheet.create({
    box: {
      paddingBottom: safeArea.bottom,
      height: 57 + safeArea.bottom,
      width: width,
      borderTopColor: themeConfig.black10,
      borderTopWidth: 1,
      flexDirection: 'row',
    },
    item: {
      flex: 1,
      alignItems: 'center',
      paddingTop: 9,
      height: 56,
    },
  })
  const getIcon = (label: string, isFocused: boolean) => {
    const index = labels.indexOf(label)
    return isFocused ? list[index].acviteIcon : list[index].icon
  }
  return <View style={style.box}>
    {state.routes.map((route, index) => {
      const isFocused = state.index === index;
      const color = isFocused ? themeConfig.blackColor : themeConfig.black50
      const onPress = () => {
        const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true })
        if (!isFocused && !event.defaultPrevented) navigation.navigate(route.name)
        DeviceEventEmitter.emit('changeMainTab', { tabName: route.name })
      };
      return <TouchableOpacity activeOpacity={1} key={index} style={style.item} onPress={onPress}>
        <View style={{ width: 24, height: 24, justifyContent: 'center', alignItems: 'center' }}>{getIcon(labels[index], isFocused)}</View>
        <BaseText fontWeight={isFocused ? "bold" : "medium"} style={{ color, fontSize: 10, marginTop: 4 }}>{labels[index]}</BaseText>
      </TouchableOpacity>
    })}
  </View>
}