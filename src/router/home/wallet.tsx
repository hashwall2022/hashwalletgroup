import { StackScreenProps } from "@react-navigation/stack"
import { RootStackParamList } from ".."
import { View } from "react-native"
import BaseText from "../../components/text"
import { FC } from "react"


type ExchangeScreenProps = StackScreenProps<RootStackParamList, 'ExchangeScreen'>
export const ExchangeScreen: FC<ExchangeScreenProps> = ({ navigation, route }) => {
  return <View>
    <BaseText>ExchangeScreen</BaseText>
  </View>
}


type ChatScreenProps = StackScreenProps<RootStackParamList, 'ChatScreen'>
export const ChatScreen: FC<ChatScreenProps> = ({ navigation, route }) => {
  return <View>
    <BaseText>ContactScreen</BaseText>
  </View>
}

