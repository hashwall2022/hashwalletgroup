import axios from 'axios';
import { BigNumber } from 'bignumber.js';
interface FetchBalancesProps {
    address: string;
    tokenAddress?: string;
    rpcUrl: string;
    decimals: number;
    abortController: AbortController;
    reqID: number;
}
export async function fetchBalances(props: FetchBalancesProps) {
    try {
        const params = props.tokenAddress ? [{ to: props.tokenAddress, data: `0x70a08231000000000000000000000000${props.address.replace('0x', '')}` }, 'latest'] : [props.address, 'latest'];
        const method = props.tokenAddress ? 'eth_call' : 'eth_getBalance';
        const id = props.reqID
        const request = { jsonrpc: '2.0', method, params, id }
        try {
            const response = await axios.post(props.rpcUrl, request, {
                headers: { 'Content-Type': 'application/json' },
                signal: props.abortController.signal
            })
            const responseData = response.data
            if (responseData.error) throw new Error(responseData.error.message)
            const balanceWei = responseData.result;
            const balanceBigNumber = new BigNumber(balanceWei)
            const decimals = props.decimals
            const balance: string = balanceBigNumber.dividedBy(decimals).toString()
            return balance
        }
        catch (error: any) {
            console.log(error);
            
            throw error
        }
    } catch (err) {
        console.log(err);
        throw err;
    }
}

async function fetchTokentoolGas(chainId: number) {
    const gasStationURL = "https://tokentool.bitbond.com/api/gas-price-20240116";
    try {
        const { data } = await axios({
            method: 'get',
            url: gasStationURL,
            params: {
                chain_id: chainId,
                timestamp: new Date().getTime()
            },
        });
        if (data.success) {
            return data.data.fast.price;
        } else {
            throw 'fail'
        }
    } catch (err) {
        throw err
    }
}

async function fetchGasLimit(rpcUrl: string, reqID: number) {
    try {
        const transactionObject = {
            to: '0xeC418a29a1865FF43645BA4c7FA05BeA4203d45A', // 接收者地址
            value: '0x' + (1e18).toString(16) // 将1 ETH 转为十六进制表示
        };
        const response = await axios.post(rpcUrl, {
            jsonrpc: "2.0",
            method: "eth_estimateGas",
            params: [transactionObject],
            id: reqID
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (response.data.error) {
            throw new Error(response.data.error.message);
        }

        console.log('Gas Estimate:', response.data);
        return response.data.result;
    } catch (err) {
        throw err
    }
}

async function fetchGasPrice(rpcUrl: string, reqID: number) {
    const data = {
        jsonrpc: '2.0',
        method: 'eth_gasPrice',
        params: [],
        id: reqID
    };

    try {
        const response = await axios.post(rpcUrl, data, {
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (response.data.error) {
            throw new Error(response.data.error.message);
        }

        const gasPriceWei = response.data.result;
        return gasPriceWei
    } catch (err: any) {
        throw err;
    }
}

export async function fetchGas(
    rpcUrl: string,
    chainId: number | undefined,
    reqID: number,
) {
    const computedGas = async () => {
        const gasLimit = await fetchGasLimit(rpcUrl, reqID)
        const gasPrice = await fetchGasPrice(rpcUrl, reqID)
        return gasLimit * gasPrice
    }
    if (chainId) {
        try {
            return await fetchTokentoolGas(chainId)
        } catch (error) {
            return await computedGas()
        }
    } else {
        return await computedGas()
    }
}