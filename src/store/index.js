/**
 * 全局 AppStore
 * 管理: useMock 开关 / 当前用户 / 商品数据缓存 / 会话未读数
 */

import { defineStore } from 'pinia'
import * as api from '@/api/index'

export const useAppStore = defineStore('app', {
  state: () => ({
    // true = 本地 mock 数据(默认, 开箱即用); false = 请求 server/ 真实后端
    useMock: uni.getStorageSync('USE_MOCK') !== '0',
    currentUser: null,
    goodsCache: [],
    unreadTotal: 0,
    // 华为/鸿蒙平台标识(uni 自动注入)
    platform: '',
    isLogined: false
  }),

  getters: {
    unreadCount: (state) => state.unreadTotal,
    isMockMode: (state) => state.useMock
  },

  actions: {
    setPlatform(p) {
      this.platform = p || ''
    },

    async initUser() {
      if (!this.currentUser) {
        this.currentUser = await api.getCurrentUser()
        this.isLogined = true
      }
    },

    async refreshUnread() {
      const convs = await api.getConversations()
      this.unreadTotal = convs.reduce((sum, c) => sum + (c.unread || 0), 0)
      return this.unreadTotal
    },

    setGoodsCache(list) {
      this.goodsCache = list
    },

    logout() {
      this.currentUser = null
      this.isLogined = false
      uni.removeStorageSync('token')
    }
  }
})

export default useAppStore
