/**
 * API 层
 * 统一暴露给页面使用的接口。
 * 内部根据 useMock 决定走 mockDB 还是 request()(真实后端)。
 *
 * 这样上层页面代码无需关心数据来源, 切换 mock/真实后端只需改 store.useMock。
 */

import mockDB from '@/utils/mock'
import { request, useMock } from '@/utils/request'

const isMock = () => useMock()

/** 把对象转成 query string（仅保留非空值） */
function buildQuery(params) {
  const qs = Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== null && v !== '')
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&')
  return qs ? '?' + qs : ''
}

// ============ 首页/商品 ============

/** 获取商品列表(支持分类筛选 / 关键词 / 卖家) */
export function getGoodsList(params = {}) {
  if (isMock()) {
    let list = mockDB.goods.filter((g) => g.status === 'on_sale')
    if (params.categoryId && params.categoryId !== 1) {
      list = list.filter((g) => g.categoryId === params.categoryId)
    }
    if (params.keyword) {
      list = list.filter(
        (g) => g.title.includes(params.keyword) || g.desc.includes(params.keyword)
      )
    }
    if (params.sellerId) {
      list = list.filter((g) => g.sellerId === params.sellerId)
    }
    return new Promise((resolve) => setTimeout(() => resolve(list), 200))
  }
  return request({ url: '/api/goods/list' + buildQuery(params), method: 'GET' })
}

/** 获取商品详情 */
export function getGoodsDetail(id) {
  if (isMock()) {
    const item = mockDB.goods.find((g) => g.id === Number(id)) || null
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (item) resolve(item)
        else reject(new Error('商品不存在'))
      }, 200)
    })
  }
  return request({ url: '/api/goods/' + id, method: 'GET' })
}

/** 发布商品 */
export function publishGoods(data) {
  if (isMock()) {
    return new Promise((resolve) => {
      const id = ++mockDB.sequence
      const newGoods = {
        id,
        title: data.title,
        desc: data.desc || '',
        price: data.price,
        originalPrice: data.originalPrice || data.price,
        images: data.images?.length ? data.images : ['https://picsum.photos/seed/newgw/600/600'],
        categoryId: data.categoryId || 1,
        sellerId: 1,
        status: 'on_sale',
        location: data.location || '杭州',
        tag: data.tag || '',
        sales: 0,
        liked: false,
        likeCount: 0,
        viewCount: 0,
        publishedAt: '刚刚',
        condition: data.condition || '九成新'
      }
      mockDB.goods.unshift(newGoods)
      mockDB.myPublished.unshift(newGoods)
      uni.setStorageSync('mockDB', { myPublished: mockDB.myPublished, sequence: mockDB.sequence })
      resolve({ id })
    })
  }
  return request({ url: '/api/goods', method: 'POST', data })
}

// ============ 搜索 ============
// 搜索历史为本地行为，不依赖后端

export function getSearchHistory() {
  return uni.getStorageSync('searchHistory') || []
}

export function addSearchHistory(keyword) {
  const list = getSearchHistory()
  const filtered = list.filter((k) => k !== keyword)
  filtered.unshift(keyword)
  uni.setStorageSync('searchHistory', filtered.slice(0, 10))
}

// ============ 消息/聊天 ============

/** 会话列表 */
export function getConversations() {
  if (isMock()) {
    return new Promise((resolve) => setTimeout(() => resolve(mockDB.conversations), 200))
  }
  return request({ url: '/api/conversations', method: 'GET' })
}

/** 指定会话的历史消息 */
export function getMessages(convId) {
  if (isMock()) {
    const conv = mockDB.conversations.find((c) => c.id === convId)
    const messages = [
      { id: 1, fromId: conv && conv.userId, toId: 1, content: '你好, 请问还在吗?', time: '10:00' },
      { id: 2, fromId: 1, toId: conv && conv.userId, content: '在的, 请问有什么需要?', time: '10:05' },
      { id: 3, fromId: conv && conv.userId, toId: 1, content: '价格可以再优惠一些吗? 我诚心要。', time: '10:08' }
    ]
    return new Promise((resolve) => setTimeout(() => resolve(messages), 200))
  }
  return request({ url: '/api/messages/' + convId, method: 'GET' })
}

/** 发送消息 */
export function sendMessage(convId, content, from = 1, to = 2) {
  if (isMock()) {
    return new Promise((resolve) => {
      resolve({
        id: Date.now(),
        conversationId: convId,
        fromId: from,
        toId: to,
        content,
        time: '刚刚',
        type: 'text'
      })
    })
  }
  return request({ url: '/api/messages', method: 'POST', data: { convId, content, from, to } })
}

// ============ 用户/我的 ============

export function getCurrentUser() {
  if (isMock()) {
    return new Promise((resolve) => setTimeout(() => resolve(mockDB.users[0]), 200))
  }
  return request({ url: '/api/user/me', method: 'GET' })
}

export function getMyPublishedGoods() {
  if (isMock()) {
    return new Promise((resolve) => setTimeout(() => resolve(mockDB.myPublished), 200))
  }
  return request({ url: '/api/user/goods', method: 'GET' })
}

export function getLikedGoodsList() {
  if (isMock()) {
    const list = mockDB.goods.filter((g) => mockDB.likedGoods.includes(g.id))
    return new Promise((resolve) => setTimeout(() => resolve(list), 200))
  }
  return request({ url: '/api/user/likes', method: 'GET' })
}

/** 我收到的评价 */
export function getMyComments() {
  if (isMock()) {
    const list = [
      { id: 1, user: mockDB.users[2].nickName, avatar: mockDB.users[2].avatar, rate: 5, content: '卖家很爽快, 东西和描述一致, 好评!', time: '2天前' },
      { id: 2, user: mockDB.users[3].nickName, avatar: mockDB.users[3].avatar, rate: 5, content: '物流很快, 包装很好, 已确认收货', time: '5天前' }
    ]
    return new Promise((resolve) => setTimeout(() => resolve(list), 150))
  }
  return request({ url: '/api/user/comments', method: 'GET' })
}

/** 浏览足迹 */
export function getFootprints() {
  if (isMock()) {
    const list = [mockDB.goods[0], mockDB.goods[5], mockDB.goods[3]]
    return new Promise((resolve) => setTimeout(() => resolve(list), 150))
  }
  return request({ url: '/api/user/footprints', method: 'GET' })
}

// ============ 认证 ============

/** 注册（真实后端） */
export function register(data) {
  return request({ url: '/api/auth/register', method: 'POST', data }).then((res) => {
    uni.setStorageSync('token', res.token)
    uni.setStorageSync('userInfo', res.user)
    return res
  })
}

/** 登录（真实后端） */
export function login(data) {
  return request({ url: '/api/auth/login', method: 'POST', data }).then((res) => {
    uni.setStorageSync('token', res.token)
    uni.setStorageSync('userInfo', res.user)
    return res
  })
}

/** 退出登录 */
export function logout() {
  uni.removeStorageSync('token')
  uni.removeStorageSync('userInfo')
}

/** 上传图片（真实后端上传；mock 模式直接用本地路径） */
export function uploadImage(filePath) {
  if (isMock()) {
    return Promise.resolve(filePath)
  }
  return new Promise((resolve, reject) => {
    uni.uploadFile({
      url: 'http://127.0.0.1:3000/api/upload',
      filePath,
      name: 'file',
      header: { token: uni.getStorageSync('token') || '' },
      success: (res) => {
        try {
          const body = JSON.parse(res.data)
          if (body.code === 0) resolve(body.data.url)
          else reject(new Error(body.message || '上传失败'))
        } catch (e) {
          reject(new Error('上传失败'))
        }
      },
      fail: reject
    })
  })
}
