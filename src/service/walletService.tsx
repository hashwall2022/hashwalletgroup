import { assetsService } from ".";
import { WalletETH } from "../interface";
import toolsManager, { GenerateETHWallet } from "../utils/nativeTools";

export class WalletService {
  constructor() {
  }
  async getAllWallets() {
    try {
      const list = await toolsManager?.getWalletFiles()
      const wallets: WalletETH[] = []
      if (list) {
        for (let index = 0; index < list.length; index++) {
          const address = list[index];
          const wallet = await this.readWallet(address)
          if (wallet) wallets.push(wallet)
        }
      }
      wallets.sort((a, b) => a.index - b.index)
      return wallets
    } catch (error) {
      throw error
    }
  }
  async readWallet(name: string) {
    try {
      const res = await toolsManager?.readJsonFromFile(`wallet_${name}`)
      if (res) {
        const wallet: WalletETH = JSON.parse(res)
        return wallet
      }
      throw new Error('Read wallet failed')
    } catch (error) {
      throw error
    }
  }
  async getCurrentWallet() {
    try {
      const list = await this.getAllWallets()
      if (list && list.length > 0) {
        const wallet = list.find(item => item.isSelect)
        if (wallet) return wallet
        return list[0]
      }
      return null
    } catch (error) {
      throw error
    }
  }
  async creareWallet() {
    try {
      const res = await toolsManager?.generateETHWallet()
      if (res && res.address) return this.setUpAfterCreate(res, { mnemonic: res.mnemonic })
      throw new Error('Generate wallet failed')
    } catch (error) {
      throw error
    }
  }
  async importWalletMnemonic(content: string) {
    try {
      const res = await toolsManager?.generateETHWalletByMnemonic(content)
      if (res && res.address) return this.setUpAfterCreate(res, { mnemonic: content }, true)
      throw new Error('Import wallet failed')
    } catch (error) {
      console.log('importWalletMnemonic ',error);
      
      throw error
    }
  }
  async importWalletPrivateKey(content: string, privateKeyType: 'eth' | 'btc' | 'tron' | 'sol' | string) {
    try {
      const res = await toolsManager?.generateETHWalletByPrivateKey(content, privateKeyType)
      console.log(res);

      if (res && res.address) return this.setUpAfterCreate({ ...res, privateKeyType }, { privateKey: content }, true)
      throw new Error('Import wallet failed')
    } catch (error) {
      console.log(error);
      
      throw error
    }
  }
  async setUpAfterCreate(res: GenerateETHWallet, key: any, needCheck: boolean = false) {
    const wallets = await this.getAllWallets()
    if (needCheck && wallets && wallets.length > 0) {
      for (const item of wallets) {
        if (item.address === res.address) {
          throw new Error('Wallet already exists')
        }
      }
    }
    const index = wallets ? wallets.length : 0

    const wallet: WalletETH = {
      address: res.address,
      tronAddress: res.tronAddress,
      btcAddress: res.btcAddress,
      btcAddressP2pKh: res.btcAddressP2pKh,
      btcAddressP2sh: res.btcAddressP2sh,
      solAddress: res.solAddress,
      name: 'Wallet ' + (index + 1),
      index,
      isSelect: true,
      lastBackUpTime: key.privateKey ? `${new Date().getTime()}` : undefined,
      walletType: res.privateKeyType,
    }
    // 获取其他 list，判断是否有 isSelect，如果有，取消
    if (wallets && wallets.length > 0) {
      for (const item of wallets) {
        if (item.isSelect) {
          item.isSelect = false
          await this.changeWallet(item)
        }
      }
    }
    await this.saveWallet(wallet, JSON.stringify(key))
    return wallet

  }
  async changeWallet(wallet: WalletETH) {
    try {
      const res = JSON.stringify(wallet)
      await toolsManager?.writeJsonToFile(JSON.stringify(wallet), `wallet_${wallet.address}`)
      return JSON.parse(res)
    } catch (error) {
      throw error
    }
  }
  async saveWallet(wallet: WalletETH, key: string) {
    try {
      await toolsManager?.savePassword(key, "wallet", wallet.address)
      await toolsManager?.writeJsonToFile(JSON.stringify(wallet), `wallet_${wallet.address}`)
    } catch (error) {
      throw error
    }
  }
  async getWalletPrivateKey(wallet: WalletETH): Promise<{ mnemonic: string, privateKey: string } | null> {
    try {
      const res = await toolsManager?.getPassword("wallet", wallet.address)
      if (res) return JSON.parse(res)
      return null
    } catch (error) {
      throw error
    }
  }
  async delWallet(wallet: WalletETH, callback: (isLast: boolean) => Promise<void>) {
    try {
      // 先删除所有和 wallet 相关的文件
      await toolsManager?.deleteFile(`wallet_${wallet.address}`)
      await toolsManager?.deleteFile(`${wallet.address}`)
      await assetsService.deleteCurrentWalletAssets(wallet.address)
      const list = await this.getAllWallets()
      if (list && list.length === 0) {
        // 如果是最后一个钱包，删除全局密码 ， biometrics 关闭
        await callback(true)
      }
      else {
        // 选择下一个钱包
        const nextWallet = list[0]
        nextWallet.isSelect = true
        await this.changeWallet(nextWallet)
        await callback(false)
      }
      return null
    } catch (error) {
      throw error
    }
  }
}
