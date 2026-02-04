import axios from 'axios'

const APIURL = 'https://hashnut.io/api/app/v1.0.0'

interface dataProps {
    [key: string]: any
}

const resetFormData = (data: dataProps | undefined) => {
    const formData = new URLSearchParams();
    data && Object.keys(data).forEach(key => {
        formData.append(key, data[key])
    });
    return formData
}

// 登录相关接口
type loginApiUrl = 'register' | 'loginWithUserName' | 'uploadSecretShare' | 'querySecretShare' | 'modifyLoginPwdWithOldPwd' | 'queryCustomInfo'
export const loginWallet = async (urlAPI: loginApiUrl, data?: dataProps) => {
    const formData = resetFormData(data)
    try {
        // const token = await AsyncStorage.getItem('loginToken')
        // config.timeout = 10000
        const headers = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHBpcmVzIjoxNzEzMjczNjc2LCJpZCI6IjAxSFRTWDM2ODFTSjFYR0Y1VEExVEtIWTdRIiwicm9sZTpjdXN0b20iOnRydWV9.WpZ2UYYOaBpkYap3NzG9zHTJK7DrJglS1E9uG3XDTic' ? {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Authorization': 'Bearer ' + 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHBpcmVzIjoxNzEzMjczNjc2LCJpZCI6IjAxSFRTWDM2ODFTSjFYR0Y1VEExVEtIWTdRIiwicm9sZTpjdXN0b20iOnRydWV9.WpZ2UYYOaBpkYap3NzG9zHTJK7DrJglS1E9uG3XDTic'
        } : {
            'Content-Type': 'application/x-www-form-urlencoded',
        }
        const res = await axios({
            method: 'post',
            url: APIURL + urlAPI,
            data: formData.toString(),
            headers,
            timeout: 10000
        })
        // const res = await axios.post(APIURL + '/custom/api/v1.0.0/custom/' + urlAPI, formData.toString(), token && urlAPI !== 'register' && urlAPI !== 'loginWithUserName' ? { ...config, headers: { 'Authorization': 'Bearer ' + token } } : config)
        console.log(res)
        return res
    } catch (error) {
        console.log(error, 'login')
        throw error;
    }
}

// 信用卡接口
type masterCardApiUrl = 'checkRegisterAndKyc' | 'registerAndKyc' | 'loginKycUrl' | 'cardList' | 'upload'
export const masterCard = async (method: 'post' | 'get', urlType: 'user' | 'masterCard', urlAPI: masterCardApiUrl, data?: dataProps) => {
    try {
        // const token = await AsyncStorage.getItem('loginToken')
        // const headers = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHBpcmVzIjoxNzEzMjczNjc2LCJpZCI6IjAxSFRTWDM2ODFTSjFYR0Y1VEExVEtIWTdRIiwicm9sZTpjdXN0b20iOnRydWV9.WpZ2UYYOaBpkYap3NzG9zHTJK7DrJglS1E9uG3XDTic' ? {
        //     // 'Content-Type': 'application/x-www-form-urlencoded',
        //     'Content-Type': 'application/json',
        //     'Authorization': 'Bearer ' + 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHBpcmVzIjoxNzEzMjczNjc2LCJpZCI6IjAxSFRTWDM2ODFTSjFYR0Y1VEExVEtIWTdRIiwicm9sZTpjdXN0b20iOnRydWV9.WpZ2UYYOaBpkYap3NzG9zHTJK7DrJglS1E9uG3XDTic'
        // } : {
        //     'Content-Type': 'application/json',
        // }
        const headers = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHBpcmVzIjoxNzEzMjczNjc2LCJpZCI6IjAxSFRTWDM2ODFTSjFYR0Y1VEExVEtIWTdRIiwicm9sZTpjdXN0b20iOnRydWV9.WpZ2UYYOaBpkYap3NzG9zHTJK7DrJglS1E9uG3XDTic' ? {
            // 'Content-Type': 'application/x-www-form-urlencoded',
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHBpcmVzIjoxNzEzMjczNjc2LCJpZCI6IjAxSFRTWDM2ODFTSjFYR0Y1VEExVEtIWTdRIiwicm9sZTpjdXN0b20iOnRydWV9.WpZ2UYYOaBpkYap3NzG9zHTJK7DrJglS1E9uG3XDTic'
        } : {
            'Content-Type': 'application/json',
        }
        // const formData = resetFormData(data)
        console.log(data, 'datadatadata')
        const res = await axios({
            method,
            url: APIURL + `/api/credit/v1.0.0/${urlType}/` + urlAPI,
            data,
            headers,
            timeout: 10000
        })
        console.log(res)
        // const res = await axios('get',fetchUrlTest + '/api/credit/v1.0.0/' + urlAPI, data, token ? { ...pushConfig, headers: { 'Authorization': 'Bearer ' + token } } : pushConfig)
        return res
    } catch (error) {
        console.log('error', error)
    }
}