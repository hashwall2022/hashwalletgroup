import { FC } from "react";
import { RootStackParamList } from "..";
import { MySafeAreaView } from "../../components/mySafeAreaView";
import { StackScreenProps } from "@react-navigation/stack"

type StartWalletScreenProps = StackScreenProps<RootStackParamList, 'StartWalletScreen'>
export const StartWalletScreen: FC<StartWalletScreenProps> = () => {
  return <MySafeAreaView>
  </MySafeAreaView>
}