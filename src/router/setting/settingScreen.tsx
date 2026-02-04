import { StackScreenProps } from "@react-navigation/stack"
import { RootStackParamList } from ".."
import { Image, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native"
import BaseText from "../../components/text"
import { FC } from "react"
import { Header } from "../../components/header"
import { useTheme } from "../../utils/hook"
import { AboutIcon, ArrowRightIcon, ContactIcon, GuideIcon, InviteIcon, LanguageIcon, PrivacyPolicyIcon, SettingIcon, SettingLockIcon, TermsOfServiceIcon, ThemeIcon, WalletIcon } from "../../components/icon/svg"
import { AppURLs, appConfig } from "../../appConfig"
import { flagPathMap } from "../../assets/flag"

type SettingScreenProps = StackScreenProps<RootStackParamList, 'SettingScreen'>
export const SettingScreen: FC<SettingScreenProps> = ({ navigation }) => {
  const { themeConfig } = useTheme()
  const style = StyleSheet.create({
    countryFlag: {
      width: 21,
      height: 15,
      borderColor: 'rgba(0,0,0,0.1)',
      borderWidth: 1,
    },
  })
  const sectionList = [
    [
      {
        name: 'Language',
        icon: <LanguageIcon size={24} fill={themeConfig.blackColor} />,
        value: 'English',
        onPress: () => {
          navigation.navigate('SelectListScreen', {
            title: 'Language',
            list: [
              { label: 'English', value: 'English', icon: <Image source={flagPathMap['us']} style={style.countryFlag} /> },
              // { label: '中文', value: '中文', icon: <Image source={flagPathMap['cn']} style={style.countryFlag} /> },
              // { label: '日本語', value: '日本語', icon: <Image source={flagPathMap['jp']} style={style.countryFlag} /> },
              // { label: '한국어', value: '한국어', icon: <Image source={flagPathMap['kr']} style={style.countryFlag} /> },
            ],
            selected: { label: 'English', value: 'English' },
            needSearch: false,
            callback: (item) => { }
          })
        }
      },
      // {
      //   name: 'Theme',
      //   icon: <ThemeIcon size={24} fill={themeConfig.blackColor} />,
      //   value: 'Light',
      //   onPress: () => {
      //     navigation.navigate('SelectListScreen', {
      //       title: 'Theme',
      //       list: [
      //         { label: 'Light', value: 'Light' },
      //         { label: 'Dark', value: 'Dark' },
      //       ],
      //       selected: { label: 'Light', value: 'Light' },
      //       needSearch: false,
      //       callback: (item) => { }
      //     })
      //   }
      // }
    ],
    [
      {
        name: 'Security',
        value: null,
        icon: <SettingLockIcon size={24} fill={themeConfig.blackColor} />,
        onPress: () => navigation.navigate('SecurityScreen')
      },
      {
        name: 'Contact',
        value: null,
        icon: <ContactIcon size={24} fill={themeConfig.blackColor} />,
        onPress: () => navigation.navigate('ContactScreen')
      }
    ],
    // [
    //   {
    //     name: 'Invite',
    //     icon: <InviteIcon size={24} fill={themeConfig.blackColor} />,
    //   },
    //   {
    //     name: 'Wallet Guide',
    //     icon: <GuideIcon size={24} fill={themeConfig.blackColor} />,

    //   },
    // ],
    [
      {
        name: 'Privacy Policy',
        icon: <PrivacyPolicyIcon size={24} fill={themeConfig.blackColor} />,
        value: null,
        onPress: () => navigation.navigate('WebViewScreen', { title: 'Privacy Policy', url: AppURLs.privacyPolicy, showWallet: false })
      },
      {
        name: 'Terms of Service',
        icon: <TermsOfServiceIcon size={24} fill={themeConfig.blackColor} />,
        value: null,
        onPress: () => navigation.navigate('WebViewScreen', { title: 'Terms of Service', url: AppURLs.termsOfService, showWallet: false })
      },
      {
        name: 'About US',
        icon: <AboutIcon size={24} fill={themeConfig.blackColor} />,
        onPress: () => navigation.navigate('WebViewScreen', { url: AppURLs.home, showWallet: false })
      },
    ],
  ]
  return <View style={{ flex: 1 }}>
    <Header title='Setting' hiddenBack={true} />
    <ScrollView style={{ flex: 1 }} >
      <View style={{ marginHorizontal: 24, paddingTop: 8 }}>
        {sectionList.map((section, pos) => {
          return <View key={pos}>
            {section.map((item, index) => {
              const isCache = item.name === 'Clear Cache'
              // const fill = isCache ? themeConfig.warningColor : themeConfig.blackColor
              // const fillRight = isCache ? themeConfig.warningColor : themeConfig.black30
              const fillValue = isCache ? themeConfig.warningColor : themeConfig.black50
              return <TouchableOpacity activeOpacity={0.3} key={index} style={{ paddingVertical: 16 }} onPress={item.onPress}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  {item.icon}
                  <BaseText fontWeight='medium' style={{ marginLeft: 12, color: themeConfig.titleColor, fontSize: 16 }}>{item.name}</BaseText>
                  <View style={{ flex: 1 }} />
                  {item.value ? <BaseText fontWeight='medium' style={{ color: fillValue, fontSize: 16 }}>{item.value}</BaseText> : null}
                  <ArrowRightIcon size={24} fill={themeConfig.black30} />
                </View>
              </TouchableOpacity>
            })}
            {pos === sectionList.length - 1 ? null : <View style={{ height: 1, backgroundColor: themeConfig.black10, marginVertical: 8 }} />}
          </View>
        })}
      </View>
      <BaseText style={{ textAlign: 'center', color: themeConfig.black50, fontSize: 14, marginTop: 32 }}>Version {appConfig.version}</BaseText>
    </ScrollView>

  </View>
}