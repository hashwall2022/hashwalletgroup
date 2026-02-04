APP 表格
| 事项 | 优先级 | 时间 | 状态 | 备注 |
| --- | --- | --- | --- | --- |
| 基础功能对齐其他 APP | 高 | 03-11~15 | 开发中 | 需要长期跟进
| XMTP 聊天功能接入 | 高 | 03-11~22 | 开发中 | 后续会替换为自己的聊天功能
| 铭文模块 | 中 | 03-11~22 | 待测试 |
| 皮肤模块 | 中 | 03-11~22 | 开发中 |
| 登录/注册模块 | 低 | 03-25～29 | 待测试 | 

![12](./md/1.png)

* network - chain
* 内置
  ETH 
  BSC
  POLYGON

* wallet_${address}
* wallet_network_chain.conf
* wallet_network_histroy.conf

adb reverse tcp:8081 tcp:8081
adb reverse tcp:9090 tcp:9090
adb shell input keyevent 82
## TODO 
//1. 删除钱包
//2. 切换钱包
2. 导入钱包
3. 联系人
4. 交易
  全部请求请求器 - 交易进行之后记录进去，每隔一段时间进行查询，直到查询到结果为止
5. Assets 设置
6. Dapp 浏览器设置
7. APP 跳转设置
## 如何保存私钥
1. 设置密码 -> 私钥 + 密码 进行 AES 加密 -> 存储到 keychain / keyStore
2. 启动生物识别 -> 读取 keychain / keyStore -> 解密私钥
## 问题
1. Sending `onAnimatedValueUpdate` with no listeners registered.  `open node_modules/@react-navigation/stack/src/views/Stack/Card.tsx`  
 https://github.com/react-navigation/react-navigation/issues/7839#issuecomment-1621988247

2. FIX dismissableView
https://github.com/react-navigation/react-navigation/issues/7154#issuecomment-1112673651


## HD 钱包 和 私钥钱包
1. HD 钱包是由助记词生成的，可以生成多个地址 （APP 生成钱包或者导入助记词都可以生成 HD 钱包）
2. 私钥钱包是由私钥生成的，只能生成一个链的地址 （导入私钥都可以生成私钥钱包）


router/home/homeScreen.tsx
  -> 转账 / 接收 前先要选择网络再进入对应的页面 router/network/selectNetworkScreen.tsx
  -> 资产详情 ，先进入网络配置页面
   router/network/configNetworkScreen.tsx 
   -> 从这个页面可以去到修改网络的页面 router/network/editNetworkScreen.tsx
   -> 选择某个网络的 token 页面 router/token/tokenListScreen.tsx

