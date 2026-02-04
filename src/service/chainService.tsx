import toolsManager from "../utils/nativeTools";
import defaultChain from '../assets/defaul-chain-config.json'
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Chain } from "../interface";
/*
 chain 模块分成两部分
 1. 需要选择的链列表 （作为 JSON 文件存储在本地）
 2. 当前选择的链 (存储在 localstorage 中)
*/
export class ChainService {
  static CONFIG_FILE = 'chain.json'
  static CURRENT_CHAIN = 'currentChain'
  constructor() {
  }
  async init() {
    // 读取本地 JSON 文件, 如果没有文件，则读取默认文件，并且把默认文件写入本地配置文件中
    // 请求 API - 请求失败则写入 defaultChain
    let hasFile = false
    try {
      const res = await toolsManager?.readJsonFromFile(ChainService.CONFIG_FILE)
      if (res) hasFile = true
    } catch (error) {
    }
    if (!hasFile) {
      try {
        await toolsManager?.writeJsonToFile(JSON.stringify(defaultChain), ChainService.CONFIG_FILE)
      } catch (error) {
        throw new Error('init chain error')
      }
    }
  }
  async getChainList() {
    let list: Chain[] = []
    try {
      const listStr = await toolsManager?.readJsonFromFile(ChainService.CONFIG_FILE)
      // 检查网络是否有新的，合并本地已有的 
      list = JSON.parse(listStr!)
    }
    catch (error) { 
      throw new Error('get chain list error')
    }
    return list
  }
  async getCurrentChain(address: string) {
    try {
      // 读取当前链
      const currentChainStr = await AsyncStorage.getItem(`${ChainService.CURRENT_CHAIN}_${address}`)
      let currentChain: Chain | null = null
      // 如果没有的话，
      if (!currentChainStr) {
        // 读取默认链
        const listStr = await toolsManager?.readJsonFromFile(ChainService.CONFIG_FILE)
        const list = JSON.parse(listStr!)
        const defaultChain = list[0]
        // save
        await AsyncStorage.setItem(`${ChainService.CURRENT_CHAIN}_${address}`, JSON.stringify(defaultChain))
        currentChain = defaultChain
      }
      else {
        currentChain = JSON.parse(currentChainStr!)
      }
      return currentChain


    } catch (error) {
      throw new Error('get current chain error')
    }
  }
  async setCurrentChain(address: string, chain: Chain) {
    try {
      await AsyncStorage.setItem(`${ChainService.CURRENT_CHAIN}_${address}`, JSON.stringify(chain))
    } catch (error) {
      console.log(error);
      
      throw new Error('set current chain error')
    }
  }
}