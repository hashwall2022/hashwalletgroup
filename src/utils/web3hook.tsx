import { useState, useEffect, useRef } from 'react'
import { fetchGas } from './web3fetch'
import { useWallet } from './hook'
import axios from 'axios'
import { Asset } from '../interface'
import { assetsService } from '../service'
import { DeviceEventEmitter } from 'react-native'

const axiosInstance = axios.create({
    timeout: 20000,
    baseURL: 'https://dev-omega-one.vercel.app/api/v1/',
})

const useBalances = () => {
    const { wallet } = useWallet();
    const [loading, setLoading] = useState<boolean>(false)
    const [error, setError] = useState<string | null>(null)
    const abortControllerRef = useRef(new AbortController())
    const [allBalances, setAllBalances] = useState<number>(0)
    const [list, setList] = useState<Asset[]>([])
    const idRef = useRef(0)
    useEffect(() => {
        getData()
        // 监听事件 updateWalletNetwork
        const event = DeviceEventEmitter.addListener('updateWalletNetwork', () => {
            abortControllerRef.current.abort()
            getData()
        })
        return () => {
            abortControllerRef.current.abort()
            event.remove()
        }
    }, [wallet?.address])
    const getData = async () => {
        const assets = await assetsService.getCurrentWalletAssets(wallet!)
        abortControllerRef.current.abort()
        abortControllerRef.current = new AbortController()
        setLoading(true)
        idRef.current += 1
        setError(null)
        let total = 0
        try {
            const id = idRef.current
            const newAssets = [...assets]
            setList(newAssets)
            for (let index = 0; index < newAssets.length; index++) {
                const nowTs = new Date().getTime()
                const element = assets[index];
                if (element.ts && nowTs - element.ts <= 1000 * 30) {
                    total += Number(element.usd)
                    continue
                }
                element.loading = true
                setLoading(false)
                setList([...newAssets])
                let url = ''
                switch (element.type) {
                    case 'btc':
                        url = `balance?chainType=BTC&address=${wallet?.btcAddress}&priceType=USD`
                        break;
                    case 'evm':
                        if (element.tokenAddress) url = `balance?chainType=EVM&address=${wallet?.address}&priceType=USD&rpcURL=${decodeURIComponent(element.rpcUrl)}&tokenAddress=${element.tokenAddress}`
                        else url = `balance?chainType=EVM&address=${wallet?.address}&priceType=USD&rpcURL=${decodeURIComponent(element.rpcUrl)}&symbol=${element.symbol}`
                        break
                    case 'tron':
                        url = `balance?chainType=TRON&address=${wallet?.tronAddress}&priceType=USD`
                        if (element.tokenAddress) url = url + `&tokenAddress=${element.tokenAddress}`
                        break;
                    case 'sol':
                        url = `balance?chainType=SOL&address=${wallet?.solAddress}&priceType=USD`
                        if (element.tokenAddress) url = url + `&tokenAddress=${element.tokenAddress}`
                        break;
                }
                if (id !== idRef.current) break
                if (url === '') throw new Error('Invalid chain type')
                const response = await axiosInstance.get(url, { signal: abortControllerRef.current.signal })
                console.log(element.name + '-- ', response.data.data);

                if (response.status !== 200) throw new Error('Invalid response')
                if (response.data.data) {
                    const { balanceFormat, usd } = response.data.data
                    element.balance = balanceFormat
                    element.usd = usd
                    total += Number(usd)
                }
                element.loading = false
                await assetsService.changeAssetItemBalance(element.id, element.balance, element.usd, wallet?.address!)
                setList([...newAssets])
            }
            setAllBalances(total)
        } catch (err: any) {
            // CanceledError 不拦截
            if (err.name === 'AbortError' || err.message === 'canceled') return
            setError(err.message)
        }
        finally {
            setLoading(false)
        }
    }
    return { assets: list, loading, error, fetchBalancesAgain: () => getData(), allBalances };
}
const useEtherGas = (rpcUrl: string, chainId?: number) => {
    const [gas, setGas] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const abortControllerRef = useRef(new AbortController())
    const requestIDRef = useRef(0)

    useEffect(() => {
        getData()
        return () => {
            abortControllerRef.current.abort()
        }
    }, []);

    const getData = async () => {
        setLoading(true)
        try {
            requestIDRef.current += 1
            const res = await fetchGas(rpcUrl, chainId, requestIDRef.current);
            setGas(res)
        } catch (err: any) {
            setError(err.message)
            setLoading(false)
        }
        finally {
            setLoading(false)
        }
    }

    return { gas, loading, error, fetchGasAgain: () => getData() };
}

export { useBalances, useEtherGas }
