import { FC, useEffect, useMemo, useRef, useState } from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { useTheme, useWindowsChange } from "../../utils/hook";
import BaseText from "../../components/text";
import { CopyIcon } from "../../components/icon/svg";

interface ConfirmBackupProps {
  callback: (flag: boolean) => void
  mnemonic: string
  disable: boolean
  resetRef?: (cb: () => void) => void
}
export const ConfirmBackup: FC<ConfirmBackupProps> = ({ callback, mnemonic, disable, resetRef }) => {
  const { themeConfig } = useTheme()
  const { width } = useWindowsChange()
  const [selectList, setSelectList] = useState<string[]>([])
  useEffect(() => {
    resetRef && resetRef(() => {
      setSelectList([])
    })
  }, [])
  const splitMnemonic = useMemo(() => {
    const list = mnemonic.split(' ')
    const newList = [...list]
    for (let i = 0; i < newList.length; i++) {
      const randomIndex = Math.floor(Math.random() * newList.length)
      const temp = newList[i]
      newList[i] = newList[randomIndex]
      newList[randomIndex] = temp
    }
    return newList
  }, [mnemonic])
  // console.log(mnemonic);
  
  const style = StyleSheet.create({
    title: {
      marginTop: 20,
      marginBottom: 5,
      fontSize: 25,
      color: themeConfig.titleColor,
    },
    desc: {
      fontSize: 16,
      marginVertical: 16,
      color: themeConfig.descColor,
    },
    box: {
      marginTop: 16,
      borderRadius: 16,
      paddingTop: 22,
      paddingBottom: 10,
      paddingHorizontal: 18,
      backgroundColor: themeConfig.f5Color,
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    item: {
      width: (width - 48 - 36 - 24) * 0.5,
      height: 36,
      borderRadius: 8,
      justifyContent: 'center',
      alignItems: 'center',
      marginHorizontal: 6,
      marginBottom: 12,
    },
    copyBox: {
      flexDirection: 'row',
      marginTop: 10,
    },
    copyBtn: {
      height: 36,
      paddingVertical: 8,
      borderRadius: 8,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    contronBox: {
      flexDirection: 'row',
    },
    btn: {
      flex: 1,
      marginBottom: 30,
      marginTop: 40,
      height: 56,
      borderRadius: 12,
      alignItems: "center",
      justifyContent: "center",
      opacity: 1
    },
    btnText: {
      fontSize: 16,
      color: themeConfig.titleColor
    },
  })
  const handleSelectText = (text: string) => {
    if (disable) return
    const index = selectList.findIndex(item => item === text)
    let arr = []
    if (index > -1) {
      const newList = [...selectList]
      newList.splice(index, 1)
      arr = newList
      setSelectList(arr)
    } else {
      arr = [...selectList, text]
    }
    setSelectList(arr)
    // 判断是否正确
    if (arr.length === splitMnemonic.length) callback(arr.join(' ') === mnemonic)
  }
  return <>
    <BaseText fontWeight="medium" style={style.desc}>Please click the words in the correct order to confirm your mnemonic.</BaseText>
    <View style={style.box}>
      {splitMnemonic.map((item, index) => {
        const selectIndex = selectList.findIndex(selectItem => selectItem === item)
        const isSelect = selectIndex > -1
        return <TouchableOpacity key={index} style={[style.item, {
          backgroundColor: isSelect ? themeConfig.mainBgColor : themeConfig.bgColor,
        }]} onPress={() => handleSelectText(item)}>
          <BaseText fontWeight="medium" style={{ color: themeConfig.titleColor, fontSize: 13 }}>
            {isSelect ? `${selectIndex + 1}. ${item}` : item}
          </BaseText>
        </TouchableOpacity>
      })}
    </View>
  </>
}

interface BackupBoxProps {
  mnemonic: string
  privateKey?: string
  showPrivateKey?: boolean
  handleCopy?: () => void
}
export const BackupBox: FC<BackupBoxProps> = ({ mnemonic, showPrivateKey, privateKey, handleCopy }) => {
  const { themeConfig } = useTheme()
  const { width } = useWindowsChange()
  const splitMnemonic = mnemonic.split(' ')
  const style = StyleSheet.create({
    title: {
      marginTop: 20,
      marginBottom: 5,
      fontSize: 25,
      color: themeConfig.titleColor,
    },
    desc: {
      fontSize: 16,
      marginVertical: 16,
      color: themeConfig.descColor,
    },
    boxPrivate: {
      marginTop: 16,
      borderRadius: 16,
      paddingTop: 22,
      paddingBottom: 10,
      paddingHorizontal: 18,
      backgroundColor: themeConfig.f5Color,
    },
    itemPrivate: {
      paddingVertical: 8,
      paddingHorizontal: 18,
      borderRadius: 8,
      backgroundColor: themeConfig.bgColor,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 12,
    },
    box: {
      marginTop: 16,
      borderRadius: 16,
      paddingTop: 22,
      paddingBottom: 10,
      paddingHorizontal: 18,
      backgroundColor: themeConfig.f5Color,
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    item: {
      width: (width - 48 - 36 - 24) * 0.5,
      height: 36,
      borderRadius: 8,
      backgroundColor: themeConfig.bgColor,
      justifyContent: 'center',
      alignItems: 'center',
      marginHorizontal: 6,
      marginBottom: 12,
    },
    copyBox: {
      flexDirection: 'row',
      marginTop: 10,
    },
    copyBtn: {
      height: 36,
      paddingVertical: 8,
      borderRadius: 8,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    contronBox: {
      flexDirection: 'row',
    },
    btn: {
      flex: 1,
      marginBottom: 30,
      marginTop: 40,
      height: 56,
      borderRadius: 12,
      alignItems: "center",
      justifyContent: "center",
      opacity: 1
    },
    btnText: {
      fontSize: 16,
      color: themeConfig.titleColor
    },
  })
  return <>
    <BaseText fontWeight="medium" style={style.desc}>{`Back up your ${showPrivateKey ? 'private key' : 'mnemonic'} in a safe place. It is the only way to recover your wallet.`}</BaseText>
    {showPrivateKey ? <View style={style.boxPrivate}>
      <View style={style.itemPrivate}>
        <BaseText fontWeight="medium" style={{ color: themeConfig.titleColor, fontSize: 13 }}>{privateKey}</BaseText>
      </View>
    </View> :
      <View style={style.box}>
        {splitMnemonic.map((item, index) => <View key={index} style={style.item}>
          <BaseText fontWeight="medium" style={{ color: themeConfig.titleColor, fontSize: 13 }}>{`${index + 1}. ${item}`}</BaseText>
        </View>)}
      </View>}
    <View style={style.copyBox}>
      <View style={{ flex: 1 }} />
      <TouchableOpacity style={style.copyBtn} onPress={handleCopy}>
        <CopyIcon size={16} fill={themeConfig.mainBgColor} />
        <BaseText fontWeight="medium" style={{ color: themeConfig.mainBgColor, fontSize: 12 }}>Copy to clipboard</BaseText>
      </TouchableOpacity>
      <View style={{ flex: 1 }} />
    </View>
  </>
}