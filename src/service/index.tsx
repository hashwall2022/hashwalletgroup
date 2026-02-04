import { WalletService } from "./walletService";
import { GlobalConfigService } from "./globalConfigService"
import { SystemConfigService } from "./systemConfigService"
import { AssetsService } from "./AssetsService";
import { ContactService } from './contactService'
//分成几个模块
// wallet 模块
// contract 模块
// globleConfig 模块
// systemConfig 模块
export const walletService = new WalletService()
export const globalConfigService = new GlobalConfigService()
export const systemConfigService = new SystemConfigService()
export const assetsService = new AssetsService()
export const contactService = new ContactService()




