import { Dispatch, FC, SetStateAction } from "react"
import { StyleSheet, TouchableOpacity, View } from "react-native"
import { MyTextInput } from "../textInput"
import { CloseIcon, SearchIcon } from "../icon/svg"
import { useTheme, useWindowsChange } from "../../utils/hook"
import { DismissableFlatList } from "../fix/dismissableView"
import BaseText from "../text"
interface SearchListProps<ItemT> {
  search: string
  setSearch: Dispatch<SetStateAction<string>>
  hideSearch?: boolean
  data: ArrayLike<ItemT> | null | undefined;
  renderItem: (item: ItemT) => JSX.Element
  placeholder: string
  hideItemSeparatorComponent?: boolean
  nullLabel?: string
}

export const SearchListView: FC<SearchListProps<any>> = ({ nullLabel, search, setSearch, data, renderItem, placeholder, hideSearch, hideItemSeparatorComponent }) => {
  const { themeConfig } = useTheme()
  const { safeArea } = useWindowsChange()
  const HEIGHT = 45
  const style = StyleSheet.create({
    itemInputText: {
      flex: 1,
      height: HEIGHT,
      fontSize: 16,
      paddingHorizontal: 12,
      backgroundColor: themeConfig.f5Color,
      borderRadius: 16,
      color: themeConfig.titleColor,
      justifyContent: 'center',
    },
  })
  return <View style={{ flex: 1 }}>
    {hideSearch ? <View style={{ height: 0 }} /> : <View style={{ height: HEIGHT, flexDirection: 'row', alignItems: 'center', marginVertical: 15, marginHorizontal: 20 }}>
      <MyTextInput
        leftIcon={<View style={{ marginLeft: 12 }}><SearchIcon size={16} fill={themeConfig.black30} /></View>}
        rightIcon={search.length === 0 ? null : <TouchableOpacity style={{ width: 56, height: HEIGHT, alignItems: 'center', justifyContent: 'center' }} onPress={() => setSearch('')}>
          <CloseIcon size={22} fill={themeConfig.black30} />
        </TouchableOpacity>}
        containerStyle={{ flex: 1 }}
        returnKeyType="search"
        selectionColor={themeConfig.mainBgColor}
        style={style.itemInputText}
        value={search}
        onChangeText={setSearch}
        placeholder={placeholder}
      />
    </View>}
    <DismissableFlatList
      data={data}
      ItemSeparatorComponent={hideItemSeparatorComponent ? null : () => <View style={{ height: 1, backgroundColor: themeConfig.black10, marginHorizontal: 20 }} />}
      keyExtractor={(item: any, index: any) => index.toString()}
      ListFooterComponent={() => <View style={{ height: safeArea.bottom }} />}
      ListEmptyComponent={<View style={{ height: 200, justifyContent: 'center', alignItems: 'center' }}>
        <BaseText style={{ color: themeConfig.black50, fontSize: 22 }}>{nullLabel || 'No data'}</BaseText>
      </View>}
      renderItem={renderItem}
    />
  </View>
}