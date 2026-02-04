import { StackScreenProps } from "@react-navigation/stack"
import { RootStackParamList } from ".."
import { Image, TouchableHighlight, TouchableOpacity, View } from "react-native"
import { FC, useState } from "react"
import { useTheme } from "../../utils/hook"
import { SlideHeader } from "../../components/header"
import { SelectIcon, SettingIcon } from "../../components/icon/svg"
import BaseText from "../../components/text"
import { SearchListView } from "../../components/searchList"

type SelectListScreenProps = StackScreenProps<RootStackParamList, 'SelectListScreen'>
export interface SelectItem {
  icon?: JSX.Element | string 
  label: string
  value: string | number
  desc?: string
}
export const SelectListScreen: FC<SelectListScreenProps> = ({ navigation, route }) => {
  const { themeConfig } = useTheme()
  const [search, setSearch] = useState('')
  const { list, selected, callback, needSearch, title } = route.params
  const [selectedItem, setSelectedItem] = useState(selected)
  const filterList = needSearch ? list.filter(item => item.label.toLowerCase().includes(search.toLowerCase()) || item.value.toString().toLowerCase().includes(search.toLowerCase())) : list
  const handleDone = () => {
    callback(selectedItem)
    navigation.goBack()
  }
  const handleSelectItem = (item: SelectItem) => {
    setSelectedItem(item)
  }
  const hasChange = selectedItem.value !== selected.value
  return <View style={{ flex: 1, backgroundColor: themeConfig.bgColor }}>
    <SlideHeader
      title={title}
      rightBtn={<TouchableOpacity activeOpacity={hasChange ? 0.6 : 0.3} style={{ width: 56, height: 56, alignItems: 'center', justifyContent: 'center', opacity: hasChange ? 1 : 0.3 }} onPress={handleDone}>
        <BaseText fontWeight={700} style={{ color: themeConfig.titleColor, fontSize: 16 }}>Done</BaseText>
      </TouchableOpacity>}
    />
    <SearchListView
      search={search}
      hideSearch={!needSearch}
      setSearch={setSearch}
      data={filterList}
      renderItem={({ item }) => <Item item={item} isSelected={item.value === selectedItem.value} onPress={() => handleSelectItem(item)} />}
      placeholder='Search'
    />
  </View>
}


const Item: FC<{ item: SelectItem, isSelected: boolean, onPress?: () => void }> = ({ item, isSelected, onPress }) => {
  const { themeConfig } = useTheme()
  const renderIcon = () => {
    if (!item.icon) return <View style={{ height: 30 }} />
    if (typeof item.icon === 'string') {
      return <Image 
      style={{ width: 30, height: 30, borderRadius: 15 }} 
      source={{ uri: item.icon }} 
      />
    }
    
    return item.icon
  }
  return <TouchableHighlight underlayColor={themeConfig.black10} onPress={onPress} style={{ backgroundColor: themeConfig.bgColor }}>
    <View style={{ flexDirection: 'row', alignItems: 'center', marginHorizontal: 20, paddingVertical: 16 }}>
      {renderIcon()}
      <View style={{ marginHorizontal: 15, flex: 1 }}>
        <BaseText fontWeight={600} style={{ color: themeConfig.titleColor, fontSize: 16 }}>{item.label}</BaseText>
        {item.desc ? <BaseText style={{ color: themeConfig.black50, fontSize: 12, marginTop: 3 }}>{item.desc}</BaseText> : null}
      </View>
      {isSelected && <SelectIcon size={16} fill={themeConfig.titleColor} />}
    </View>
  </TouchableHighlight>
}