import { StackScreenProps } from "@react-navigation/stack"
import { RootStackParamList } from ".."
import { FC, useMemo, useState } from "react"
import { MySafeAreaView } from "../../components/mySafeAreaView"
import { Header } from "../../components/header"
import { useGlobalConfig, useSleep, useTheme } from "../../utils/hook"
import { ArrowRightIcon, RestIcon, SettingLockIcon } from "../../components/icon/svg"
import { Platform, ScrollView, TouchableOpacity, View } from "react-native"
import BaseText from "../../components/text"
import { appConfig } from "../../appConfig"
import { FaceIDIcon } from "../../components/icon/faceID"
import { BioIcon } from "../../components/icon/bio"
import BaseSwitch from "../../components/baseSwitch"


type SecurityScreenProps = StackScreenProps<RootStackParamList, 'SecurityScreen'>
export const SecurityScreen: FC<SecurityScreenProps> = ({ navigation, route }) => {
  const { themeConfig } = useTheme()
  const { globalConfig, setBiometric } = useGlobalConfig()
  const { sleep } = useSleep()
  const sectionList = useMemo(() => {
    const bioArr = []
    if (globalConfig.isCreateGlobalPassword) {
      if (appConfig.bioType === 2) {
        bioArr.push({
          name: 'Face ID',
          icon: <FaceIDIcon size={24} fill={themeConfig.blackColor} />,
          value: null,
          type: 'Switch',
          onPress: () => { }
        })
      }
      else if (appConfig.bioType === 1) {
        bioArr.push({
          name: Platform.OS === 'ios' ? 'Touch ID' : 'Biometric',
          icon: <BioIcon width={24} height={24} fill={themeConfig.blackColor} />,
          value: null,
          type: 'Switch',
          onPress: () => { }
        })
      }
    }

    return [
      bioArr,
      [
        {
          name: globalConfig.isCreateGlobalPassword ? 'Change passcode' : 'Set passcode',
          icon: <SettingLockIcon size={24} fill={themeConfig.blackColor} />,
          value: null,
          type: 'click',
          onPress: () => {
            if (globalConfig.isCreateGlobalPassword) {
              navigation.navigate('LockScreen', {
                showBack: true,
                disableBio: true,
                isNotFrist: true,
                callback: async () => {
                  await sleep(250)
                  navigation.navigate('SetLockScreen', { hiddenBio: true })
                }
              })
            }
            else navigation.navigate('SetLockScreen', { hiddenBio: true })

          }
        },
      ]
    ]
  }, [globalConfig])
  const handleBio = async () => {
    return new Promise<boolean>((resolve) => {
      navigation.navigate('LockScreen', {
        showBack: true,
        disableBio: true,
        isNotFrist: true,
        callback: () => {
          resolve(true)
        }
      })
    })
  }
  const handleChangeSwitch = async () => {
    if (globalConfig.isOpenBiometric) {
      // 关闭之前需要验证密码
      const f = await handleBio()
      if (f) setBiometric(false)
      return f ? false : true
    }
    else {
      setBiometric(true)
      return true
    }

  }
  return <MySafeAreaView backgroundColor={themeConfig.bgColor}>
    <Header title='Security' hideStatusBar />
    <ScrollView style={{ flex: 1 }} >
      <View style={{ marginHorizontal: 24, paddingTop: 8 }}>
        {sectionList.map((section, pos) => {
          if (section.length === 0) return null
          return <View key={pos}>
            {section.map((item, index) => {
              const isCache = item.name === 'Clear Cache'
              const needSwitch = item.type === 'Switch'
              const fill = isCache ? themeConfig.warningColor : themeConfig.blackColor
              const fillRight = isCache ? themeConfig.warningColor : themeConfig.black30
              const fillValue = isCache ? themeConfig.warningColor : themeConfig.black50
              return <TouchableOpacity disabled={needSwitch} activeOpacity={needSwitch ? 1 : 0.3} key={index} style={{ paddingVertical: needSwitch ? 10 : 16 }} onPress={item.onPress}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  {item.icon}
                  <BaseText fontWeight='medium' style={{ marginLeft: 12, color: fill, fontSize: 16 }}>{item.name}</BaseText>
                  <View style={{ flex: 1 }} />
                  {item.value ? <BaseText fontWeight='medium' style={{ color: fillValue, fontSize: 16 }}>{item.value}</BaseText> : null}
                  {needSwitch ? <BaseSwitch state={globalConfig.isOpenBiometric || false} handleSwitch={handleChangeSwitch} /> : <ArrowRightIcon size={24} fill={fillRight} />}
                </View>
              </TouchableOpacity>
            })}
            {pos === sectionList.length - 1 ? null : <View style={{ height: 1, backgroundColor: themeConfig.black10, marginVertical: 8 }} />}
          </View>
        })}
      </View>
    </ScrollView>
  </MySafeAreaView>
}