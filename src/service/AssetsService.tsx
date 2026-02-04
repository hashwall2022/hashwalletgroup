import AsyncStorage from "@react-native-async-storage/async-storage"
import { Asset, AssetConfig, TokenConfig, WalletETH } from "../interface"
import defaultAssets from '../assets/defaul-chain-config.json'
import { deepClone } from "../utils/helper"

/**
 *  资产分成三部分
 *  1. 默认的资产列表 （defaultAssets）
 *    资产列表分成两种，一种是链，一种是链下的token，以一个树状结构存储
 *  2. 按照钱包 address 存储的资产列表 LocalAssets
 *  3. 用户自定义的资产列表 （userAssets）
 * 
 *  资产不进全局数据流，只在需要用到的页面去获取
 * 
 *  在不同页面的不同展示
 *  1. 首页：需要按照 address 展示资产列表,把树状结果按照顺序平铺成数组来展示
 *  2. Network Page: 展示所有的链，链是否被选中,链下的 token 是否被选中，
 *    * 如果取消选中链，那么所有的子 token 都取消选中
 *  3. Token Page: 展示链下的token，token是否被选中 
 *    * 如果没有被选中，那么选中的时候，需要把链也选中
 */
interface LocalAssets {
  id: string
  balance?: string
  usd?: string
  ts?: number
}
export class AssetsService {
  static CURRENT_ASSETS = 'currentAssets_1_1'
  static CUSTOM_CHAIN = 'customChain_'
  static CUSTOM_TOKEN = 'customToken_'
  static PrivateKeyTypes = [
    {
      icon: 'https://raw.githubusercontent.com/amazingCoding/web3Config/master/app_icon/eth.png?raw=true',
      label: 'Ethereum',
      value: 'eth',
    },
    {
      icon: 'https://raw.githubusercontent.com/amazingCoding/web3Config/master/app_icon/btc.png?raw=true',
      label: 'Bitcoin',
      value: 'btc',
    },
    {
      icon: 'https://raw.githubusercontent.com/amazingCoding/web3Config/master/app_icon/sol.png?raw=true',
      label: 'Solana',
      value: 'sol',
    },
    {
      icon: 'https://raw.githubusercontent.com/amazingCoding/web3Config/master/app_icon/tron.png?raw=true',
      label: 'Tron',
      value: 'tron',
    }
  ]
  async getAllAssets(): Promise<AssetConfig[]> {
    const list: AssetConfig[] = []
    const allAssets = [...defaultAssets]
    for (let index = 0; index < allAssets.length; index++) {
      const element = allAssets[index];
      list.push(deepClone(element))
    }
    // 检查是否有自定义链 或者 自定义的token
    for (let index = 0; index < list.length; index++) {
      const element = list[index];
      const tokens = await this.getCustomeTokenList(element.id)
      if (tokens.length > 0) console.log('getAllAssets', tokens.length);
      // 合并
      element.tokens = [...element.tokens || [], ...tokens]
      if (tokens.length > 0) console.log('getAllAssets', element.tokens.length);
    }
    // 检查是否有改写的链 或者 改写的token
    // 合并
    return list
  }
  async getCurrentWalletAssets(wallet: WalletETH): Promise<Asset[]> {
    const list: Asset[] = []
    const allAssets = await this.getAllAssets()
    const assets: LocalAssets[] = await this.getCache(wallet.address)
    const assetIds = assets.map((item) => item.id)
    for (let index = 0; index < allAssets.length; index++) {
      const element = allAssets[index];
      if (assetIds.includes(element.id)) {
        // 判断 element.tokens 是否在 assets 中
        let hasChild = false
        if (element.tokens) {
          for (let index = 0; index < element.tokens.length; index++) {
            const e = element.tokens[index];
            if (assetIds.includes(e.id)) {
              hasChild = true
              break
            }
          }
        }
        // assets
        const asset = assets.find((item) => item.id === element.id)
        list.push({
          type: element.type as any,
          desc: element.desc || element.name,
          rpcUrl: element.rpcUrl!,
          icon: element.icon,
          name: element.name,
          symbol: element.symbol!,
          balance: asset?.balance || '0.00',
          usd: asset?.usd || '0.00',
          hasChild,
          id: element.id,
          ts: asset?.ts || 0,
        })
        if (element.tokens) {
          let flag = false
          element.tokens.forEach((token, index) => {
            if (assetIds.includes(token.id)) {
              flag = true
              const asset = assets.find((item) => item.id === token.id)
              list.push({
                type: element.type as any,
                desc: token.desc,
                rpcUrl: element.rpcUrl,
                icon: token.icon,
                name: token.name,
                symbol: token.symbol,
                balance: asset?.balance || '0.00',
                usd: asset?.usd || '0.00',
                tokenAddress: token.tokenAddress,
                isLastChild: false,
                id: token.id,
                ts: asset?.ts || 0,
              })
            }
          })
          if (flag) list[list.length - 1].isLastChild = true
        }
      }
    }
    return list
  }
  async deleteCurrentWalletAssets(address: string) {
    await AsyncStorage.removeItem(`${AssetsService.CURRENT_ASSETS}_${address}`)
  }

  async getCache(address: string): Promise<LocalAssets[]> {
    const assetsStr = await AsyncStorage.getItem(`${AssetsService.CURRENT_ASSETS}_${address}`)
    let assets: LocalAssets[] = []
    if (assetsStr) assets = JSON.parse(assetsStr) as LocalAssets[]
    else {
      const arr = [
        'default-1718971954802',
        'default-1718971954803',
        'default-1718971954804',
        'default-1718971954805',
        'default-1718971954806',
        'default-1718971954807',
        'default-1718971954808',
        'default-1718971954809',
      ]
      arr.map((id) => assets.push({ id }))
      await AsyncStorage.setItem(`${AssetsService.CURRENT_ASSETS}_${address}`, JSON.stringify(assets))
    }
    console.log(assets);

    return assets
  }
  async getAllNetWorkWithIsSelect(address: string): Promise<AssetConfig[]> {
    let assets: LocalAssets[] = await this.getCache(address)
    const ids: string[] = assets.map((item) => item.id)
    const list: AssetConfig[] = []
    const allAssets = await this.getAllAssets()
    for (let index = 0; index < allAssets.length; index++) {
      const element = allAssets[index]
      const isSelect = ids.includes(element.id)
      list.push({ ...(element as any), isSelect })
      const e = list[list.length - 1]
      if (e.tokens) {
        e.tokens.forEach((item) => {
          item.isSelect = isSelect === false ? isSelect : ids.includes(item.id)
        })
      }
    }
    return list
  }
  async getTokensWithIsSelect(id: string, address: string): Promise<AssetConfig[]> {
    let assets: LocalAssets[] = await this.getCache(address)
    const ids: string[] = assets.map((item) => item.id)
    const list: AssetConfig[] = []
    const allAssets = await this.getAllAssets()
    for (let index = 0; index < allAssets.length; index++) {
      const element = allAssets[index]
      if (element.id === id) {
        if (element.tokens) {
          element.tokens.forEach((item) => {
            list.push({ ...(item as any), isSelect: ids.includes(item.id) })
          })
        }
        break
      }
    }
    return list
  }
  async changeAssetSelectStatus(address: string, id: string) {
    const assets: LocalAssets[] = await this.getCache(address)
    const index = assets.findIndex((item) => item.id === id)
    if (index === -1) {
      assets.push({ id })
    } else {
      assets.splice(index, 1)
    }
    await AsyncStorage.setItem(`${AssetsService.CURRENT_ASSETS}_${address}`, JSON.stringify(assets))
  }
  async changeAssetsSelectStatus(address: string, ids: string[], flag: boolean) {
    const assets: LocalAssets[] = await this.getCache(address)
    let newAssets: LocalAssets[] = []
    if (flag) {
      for (let index = 0; index < assets.length; index++) {
        const element = assets[index];
        if (!ids.includes(element.id)) newAssets.push(element)
      }
      for (let index = 0; index < ids.length; index++) {
        const id = ids[index]
        newAssets.push({ id })
      }
    }
    else {
      for (let index = 0; index < assets.length; index++) {
        const element = assets[index];
        if (!ids.includes(element.id)) newAssets.push(element)
      }
    }
    await AsyncStorage.setItem(`${AssetsService.CURRENT_ASSETS}_${address}`, JSON.stringify(newAssets))
  }
  async changeAssetItemBalance(id: string, balance: string, usd: string, address: string) {
    const assetsStr = await AsyncStorage.getItem(`${AssetsService.CURRENT_ASSETS}_${address}`)
    let assets: LocalAssets[] = []
    if (assetsStr) assets = JSON.parse(assetsStr) as LocalAssets[]
    const index = assets.findIndex((item) => item.id === id)
    const ts = new Date().getTime()
    assets[index] = {
      ...assets[index],
      balance,
      usd,
      ts,
    }
    await AsyncStorage.setItem(`${AssetsService.CURRENT_ASSETS}_${address}`, JSON.stringify(assets))
  }
  async addCustomChain(chain: AssetConfig) { }
  async addCustomToken(token: TokenConfig, id: string) {
    const res = await AsyncStorage.getItem(`${AssetsService.CUSTOM_TOKEN}`)
    let list: any[] = []
    if (res) {
      list = JSON.parse(res) as any[]
      for (let index = 0; index < list.length; index++) {
        const element = list[index];
        if (element.parentID === id && element.tokenAddress === token.tokenAddress) {
          throw new Error('Token already exists')
        }
      }
    }
    list.push({ ...token, parentID: id })
    await AsyncStorage.setItem(`${AssetsService.CUSTOM_TOKEN}`, JSON.stringify(list))
  }
  async getCustomeTokenList(id: string): Promise<TokenConfig[]> {
    const res = await AsyncStorage.getItem(`${AssetsService.CUSTOM_TOKEN}`)
    let list: any[] = []
    const arr: TokenConfig[] = []
    if (res) {
      list = JSON.parse(res) as any[]
      // console.log('getCustomeTokenList', list.length);
      list = list.filter((item) => item.parentID === id)
      // 删除 parentID 字段，填充到 arr 中
      list.forEach((item) => {
        const { parentID, ...rest } = item
        arr.push(rest)
      })
    }
    return arr
  }
  async deleteCustomToken(id: string) : Promise<void> {
    const res = await AsyncStorage.getItem(`${AssetsService.CUSTOM_TOKEN}`)
    let list: any[] = []
    if (res) {
      list = JSON.parse(res) as any[]
      list = list.filter((item) => item.id !== id)
      await AsyncStorage.setItem(`${AssetsService.CUSTOM_TOKEN}`, JSON.stringify(list))
    }
  }
  getNetworkList() {
    return AssetsService.PrivateKeyTypes
  }

}