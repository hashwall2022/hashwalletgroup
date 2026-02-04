import { StackScreenProps } from "@react-navigation/stack"
import { RootStackParamList } from ".."
import { FC, useEffect, useState } from "react"
import { MySafeAreaView } from "../../components/mySafeAreaView"
import { Header } from "../../components/header"
import { useSleep, useStatusBar, useTheme } from "../../utils/hook"
import { SearchListView } from "../../components/searchList"
import { TouchableHighlight, TouchableOpacity, View } from "react-native"
import { getContrastYIQ, stringToColor } from "../../utils/helper"
import BaseText from "../../components/text"
import { AddNoBorderIcon } from "../../components/icon/svg"
import { contactService } from '../../service'
import { Contact } from '../../interface'

type ContactScreenProps = StackScreenProps<RootStackParamList, 'ContactScreen'>
export const ContactScreen: FC<ContactScreenProps> = ({ navigation, route }) => {
  const { themeConfig } = useTheme()
  const [search, setSearch] = useState('')
  useStatusBar('dark', '#ffffff', 'dark')
  const [contacts, setContacts] = useState<Contact[]>([])

  useEffect(() => {
    getData()
  }, [])
  const getData = async () => {
    try {
      const res = await contactService.readContact()
      setContacts(res)
    } catch (error) {
      console.log(error)
    }
  }

  //  忽略大小写
  const filterContacts = contacts.filter(item => item.name.toLowerCase().includes(search.toLowerCase()) || item.address.toLowerCase().includes(search.toLowerCase()))
  const handleAddContact = () => navigation.navigate('AddContactScreen', { callback: getData })
  return <MySafeAreaView backgroundColor={themeConfig.bgColor}>
    <Header
      rightBtn={<TouchableOpacity activeOpacity={0.6} style={{ width: 56, height: 56, alignItems: 'center', justifyContent: 'center' }} onPress={handleAddContact}>
        <AddNoBorderIcon size={24} fill={themeConfig.black50} />
      </TouchableOpacity>}
      title='Contact'
      hideStatusBar />
    <SearchListView
      search={search}
      setSearch={setSearch}
      nullLabel="No contact found"
      data={filterContacts}
      renderItem={({ item }) => <Item item={item} navigation={navigation} getData={getData} callback={() => {

      }} />}
      placeholder='Search Name or Address'
    />
  </MySafeAreaView>
}
const Item: FC<{ item: { name: string, address: string, memo: string }, navigation: ContactScreenProps['navigation'], getData: () => void, callback: (select: number) => void }> = ({ item, navigation, getData, callback }) => {
  const { themeConfig } = useTheme()
  const bgColor = stringToColor(item.name)
  const color = getContrastYIQ(bgColor)
  const { sleep } = useSleep()
  return <TouchableHighlight underlayColor={themeConfig.f5Color} onPress={() => navigation.navigate('ContactDetailScreen', {
    item,
    callback: async () => {
      await sleep(250)
      navigation.navigate('AddContactScreen', { item, callback: getData })
    }
  })}>
    <View
      style={{ height: 70, flexDirection: 'row', alignItems: 'center', marginHorizontal: 20, }}>
      <View style={{ width: 40, height: 40, backgroundColor: bgColor, alignItems: 'center', justifyContent: 'center' }}>
        <BaseText fontWeight={900} style={{ color, fontSize: 16, textAlign: 'center', lineHeight: 40 }}>{item.name[0]}</BaseText>
      </View>
      <View style={{ marginHorizontal: 15, flex: 1 }}>
        <BaseText numberOfLines={1} fontWeight={600} style={{ color: themeConfig.titleColor, fontSize: 16 }}>{item.name}</BaseText>
        <BaseText numberOfLines={1} style={{ color: themeConfig.black50, fontSize: 12, marginTop: 3 }}>{item.address}</BaseText>
      </View>
    </View>
  </TouchableHighlight>
}