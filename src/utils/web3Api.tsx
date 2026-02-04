import axios from "axios"
import BigNumber from "bignumber.js"


interface fetchBalanceProps {
  type: 'eth' | 'tron' | 'btc' | 'sol' | string
  rpcUrl: string
  address: string
  tokenAddress?: string
  decimals: number
  abortController: AbortController
}
let reqID = 0
export const fetchBalance = async (props: fetchBalanceProps) => {
  // fetch balance from chain
  const { type, rpcUrl, address, tokenAddress, decimals, abortController } = props
  let balance = ''
  reqID = reqID + 1
  const id = reqID + 1
  if (type === 'eth') {
    const params = props.tokenAddress ? [{ to: props.tokenAddress, data: `0x70a08231000000000000000000000000${props.address.replace('0x', '')}` }, 'latest'] : [props.address, 'latest'];
    const method = props.tokenAddress ? 'eth_call' : 'eth_getBalance';
    const request = { jsonrpc: '2.0', method, params, id }
    try {
      const response = await axios.post(rpcUrl, request, { headers: { 'Content-Type': 'application/json' }, signal: abortController.signal })
      const responseData = response.data
      if (responseData.error) throw new Error(responseData.error.message)
      const balanceWei = responseData.result;
      const balanceBigNumber = new BigNumber(balanceWei)
      balance = balanceBigNumber.dividedBy(decimals).toString()

    }
    catch (error: any) {
      throw error
    }
  }
  else if (type === 'tron') {
    if (tokenAddress) {
      // https://api.trongrid.io/v1/accounts/${tronAddress}/tokens/trc20`;
      const url = `${rpcUrl}/accounts/${tokenAddress}/tokens/trc20`
    }
    else {
      const body = { address, visible: true }
      const res = await axios.post(rpcUrl, body, { headers: { 'Content-Type': 'application/json' }, signal: abortController.signal })
      const data = res.data
      const balanceLamport = data.balance
      const balanceBigNumber = new BigNumber(balanceLamport)
      balance = balanceBigNumber.dividedBy(decimals).toString()
    }
  }
  else if (type === 'btc') {
    // fetch balance from btc
    // btc has not token, so we can use getbalance method
    const params = {
      method: "bb_getaddress",
      params: [
        ['bc1qmr6qpke7fj7wzztce37fjwxuhvcwf2k4dr30wk'],
        { "page": 1, "size": 10, "fromHeight": 0, "details": "txids" }
      ]
    }
    try {
      const response = await axios.post(rpcUrl, params, { headers: { 'Content-Type': 'application/json' }, signal: abortController.signal })
      const responseData = response.data
      if (responseData.error) throw new Error(responseData.error.message)
      const balanceSat = responseData.result.balance
      const balanceBigNumber = new BigNumber(balanceSat)
      balance = balanceBigNumber.dividedBy(decimals).toString()
    }
    catch (error: any) {
      throw error
    }
  }
  else if (type === 'sol') {
    const params = {
      id,
      "jsonrpc": "2.0",
      "method": tokenAddress ? "getTokenAccountsByOwner" : "getBalance",
      "params": tokenAddress ? [address, { "mint": tokenAddress }, { "encoding": "jsonParsed" }] : [address, { "commitment": "finalized" }]
    }
    try {
      const response = await axios.post(rpcUrl, params, { headers: { 'Content-Type': 'application/json' }, signal: abortController.signal })
      const responseData = response.data
      if (responseData.error) throw new Error(responseData.error.message)
      if (tokenAddress) {
        responseData.result.value.forEach((account: any) => {
          if (account.account.data.parsed.info.tokenAmount.uiAmount) {
            const balanceLamport = account.account.data.parsed.info.tokenAmount.uiAmount
            const balanceBigNumber = new BigNumber(balanceLamport)
            balance = balanceBigNumber.dividedBy(decimals).toString()
          }
        })
      }
      else {
        const balanceLamport = responseData.result.value
        const balanceBigNumber = new BigNumber(balanceLamport)
        balance = balanceBigNumber.dividedBy(decimals).toString()
      }

    }
    catch (error: any) {
      throw error
    }

  }
  return balance
}