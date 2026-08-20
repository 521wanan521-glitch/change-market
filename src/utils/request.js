/**
 * 统一请求封装
 * 支持两种模式(在 store 或 utils/config 中切换):
 *  - mock: 走本地 mock 数据(无需网络, 开箱即用)
 *  - api:  走真实后端 server/(需启动 npm run server)
 *
 * 通过环境变量 / store 中的 USE_MOCK 控制, 默认使用 mock。
 */

import { useAppStore } from '@/store/index'

const BASE_URL = 'http://127.0.0.1:3000'

export function useMock() {
  const store = useAppStore()
  return store.useMock
}

export function setUseMock(v) {
  const store = useAppStore()
  store.useMock = v
  uni.setStorageSync('USE_MOCK', v ? '1' : '0')
}

/**
 * 通用请求
 * @param {Object} options { url, method, data, showLoading }
 * @returns Promise
 */
export function request(options) {
  const { url, method = 'GET', data = {}, showLoading = false } = options

  if (showLoading) {
    uni.showLoading({ title: '加载中...', mask: true })
  }

  return new Promise((resolve, reject) => {
    uni.request({
      url: BASE_URL + url,
      method,
      data,
      timeout: 15000,
      header: {
        'Content-Type': 'application/json',
        token: uni.getStorageSync('token') || ''
      },
      success: (res) => {
        if (res.statusCode === 200) {
          const body = res.data
          if (body && body.code === 0) {
            resolve(body.data)
          } else {
            const msg = (body && body.message) || '请求失败'
            uni.showToast({ title: msg, icon: 'none' })
            reject(new Error(msg))
          }
        } else {
          uni.showToast({ title: '网络异常(' + res.statusCode + ')', icon: 'none' })
          reject(new Error('HTTP ' + res.statusCode))
        }
      },
      fail: (err) => {
        uni.showToast({ title: '网络连接失败', icon: 'none' })
        reject(err)
      },
      complete: () => {
        if (showLoading) uni.hideLoading()
      }
    })
  })
}

export default request
