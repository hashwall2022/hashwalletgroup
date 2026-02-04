
import { View, TouchableOpacity, Animated, StyleSheet } from 'react-native'
import React, { FC, useState, useEffect, useRef } from 'react'
import { useTheme } from '../../utils/hook'

interface BaseSwitchProps {
  state: boolean
  handleSwitch: () => Promise<boolean>
}

const BaseSwitch: FC<BaseSwitchProps> = ({ state, handleSwitch }) => {
  const { themeConfig } = useTheme()
  const [switchValue] = React.useState(new Animated.Value(state ? 27 : 3))
  const isAnimated = useRef(false)
  const style = StyleSheet.create({
    itemSwitch: {
      paddingVertical: 3,
      width: 60,
      height: 36,
      backgroundColor: themeConfig.d9Color,
      borderRadius: 18
    },
    itemSwitchBall: {
      height: 30,
      width: 30,
      backgroundColor: themeConfig.whiteColor,
      borderRadius: 30
    },
  })
  const handleChangeSwitch = async () => {
    if (isAnimated.current) return
    const f = await handleSwitch()
    isAnimated.current = true
    startAnimated(f)
  }

  const startAnimated = (bool: boolean) => {
    Animated.timing(switchValue, {
      toValue: bool ? 27 : 3,
      duration: 300,
      useNativeDriver: true
    }).start(() => {
      isAnimated.current = false
    })
  }

  return (
    <TouchableOpacity onPress={() => handleChangeSwitch()}>
      <View style={[style.itemSwitch, state ? { backgroundColor: themeConfig.mainBgColor } : {}]}>
        <Animated.View style={[style.itemSwitchBall, { transform: [{ translateX: switchValue }] }]}></Animated.View>
      </View>
    </TouchableOpacity>
  )
}

export default BaseSwitch