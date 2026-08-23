<template>
  <view class="user-page">
    <!-- 用户信息卡片 -->
    <view class="user-card">
      <view class="user-head flex">
        <image class="user-avatar" :src="user.avatar" mode="aspectFill" />
        <view class="user-info">
          <view class="nick-row flex">
            <text class="nick">{{ user.nickName }}</text>
            <text v-if="user.isRealName" class="real-badge">已实名</text>
          </view>
          <text class="credit">{{ user.credit || '完善资料获得信用分' }}</text>
        </view>
        <text class="right-arrow">›</text>
      </view>
      <view class="stat-row">
        <view class="stat-item" @click="goMyGoods('sell')">
          <text class="stat-num">{{ myGoods.length }}</text>
          <text class="stat-name">在售</text>
        </view>
        <view class="stat-item" @click="goMyGoods('buy')">
          <text class="stat-num">{{ myOrders.buy }}</text>
          <text class="stat-name">买到</text>
        </view>
        <view class="stat-item" @click="goMyGoods('like')">
          <text class="stat-num">{{ myOrders.like }}</text>
          <text class="stat-name">我想要</text>
        </view>
        <view class="stat-item" @click="goMyGoods('follow')">
          <text class="stat-num">{{ myOrders.follow }}</text>
          <text class="stat-name">关注</text>
        </view>
      </view>
    </view>

    <!-- 常用功能 -->
    <view class="menu-card">
      <view class="menu-item flex" @click="goMyGoods('sell')">
        <text class="menu-icon icon-cube">📦</text>
        <text class="menu-name">我发布的</text>
        <text class="menu-arrow">›</text>
      </view>
      <view class="menu-item flex" @click="goMyGoods('buy')">
        <text class="menu-icon icon-buy">🛍️</text>
        <text class="menu-name">我买到的</text>
        <text class="menu-arrow">›</text>
      </view>
      <view class="menu-item flex" @click="goMyGoods('like')">
        <text class="menu-icon icon-like">❤️</text>
        <text class="menu-name">我想要的</text>
        <text class="menu-arrow">›</text>
      </view>
      <view class="menu-item flex" @click="goFootprint">
        <text class="menu-icon icon-foot">👣</text>
        <text class="menu-name">浏览足迹</text>
        <text class="menu-arrow">›</text>
      </view>
    </view>

    <!-- 服务列表 -->
    <view class="menu-card">
      <view class="menu-item flex" @click="goNotice">
        <text class="menu-icon icon-order">🧾</text>
        <text class="menu-name">我的订单</text>
        <text class="menu-arrow">›</text>
      </view>
      <view class="menu-item flex" @click="goNotice">
        <text class="menu-icon icon-address">📍</text>
        <text class="menu-name">收货地址</text>
        <text class="menu-arrow">›</text>
      </view>
      <view class="menu-item flex" @click="goNotice">
        <text class="menu-icon icon-service">🛠️</text>
        <text class="menu-name">联系客服</text>
        <text class="menu-arrow">›</text>
      </view>
      <view class="menu-item flex" @click="goSetting">
        <text class="menu-icon icon-setting">⚙️</text>
        <text class="menu-name">设置</text>
        <text class="menu-arrow">›</text>
      </view>
    </view>

    <view class="logout-btn" @click="doLogout">退出登录</view>

    <view class="version">易换 v1.0.0 · 多端体验版</view>
  </view>
</template>

<script>
import { getCurrentUser, getMyPublishedGoods, getLikedGoodsList, getFootprints, logout } from '@/api/index'

export default {
  data() {
    return {
      user: {
        nickName: '闲置君',
        avatar: '',
        isRealName: true,
        credit: '芝麻信用 786'
      },
      myGoods: [],
      myOrders: {
        buy: 6,
        like: 2,
        follow: 18
      }
    }
  },
  onShow() {
    this.fetchData()
  },
  methods: {
    async fetchData() {
      const cached = uni.getStorageSync('userInfo')
      if (cached) {
        this.user = { ...this.user, ...cached }
      } else {
        try {
          const u = await getCurrentUser()
          if (u) this.user = { ...this.user, ...u }
        } catch (e) {}
      }
      try {
        const [goods, likes] = await Promise.all([getMyPublishedGoods(), getLikedGoodsList()])
        this.myGoods = goods || []
        this.myOrders.like = (likes || []).length
      } catch (e) {}
    },
    async doLogout() {
      const res = await new Promise((resolve) => {
        uni.showModal({ title: '退出登录', content: '确定要退出当前账号吗？', success: resolve })
      })
      if (res.confirm) {
        logout()
        this.user = { nickName: '未登录', avatar: '', isRealName: false, credit: '' }
        uni.reLaunch({ url: '/pages/login/login' })
      }
    },
    goMyGoods(type) {
      uni.navigateTo({
        url: '/pages/my-goods/my-goods?type=' + type
      })
    },
    goFootprint() {
      uni.navigateTo({
        url: '/pages/my-goods/my-goods?type=footprint'
      })
    },
    goNotice() {
      uni.showToast({ title: '演示模块', icon: 'none' })
    },
    goSetting() {
      uni.showToast({ title: '设置暂未开放', icon: 'none' })
    }
  }
}
</script>

<style lang="scss" scoped>
.user-page {
  padding: 20rpx 24rpx;

  .user-card {
    background: linear-gradient(135deg, #ff6a00, #ff9a3d);
    border-radius: 20rpx;
    padding: 40rpx 30rpx 30rpx;
    color: #fff;

    .user-head {
      .user-avatar {
        width: 120rpx;
        height: 120rpx;
        border-radius: 20rpx;
        background: #fff;
        margin-right: 20rpx;
      }
      .user-info {
        flex: 1;

        .nick-row {
          .nick {
            font-size: 36rpx;
            font-weight: 700;
          }
          .real-badge {
            font-size: 20rpx;
            background: rgba(255, 255, 255, 0.3);
            padding: 4rpx 12rpx;
            border-radius: 8rpx;
            margin-left: 12rpx;
          }
        }
        .credit {
          font-size: 24rpx;
          opacity: 0.9;
          margin-top: 10rpx;
          display: block;
        }
      }
      .right-arrow {
        font-size: 44rpx;
        opacity: 0.8;
      }
    }

    .stat-row {
      display: flex;
      margin-top: 40rpx;

      .stat-item {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        border-right: 1px solid rgba(255, 255, 255, 0.2);

        .stat-num {
          font-size: 40rpx;
          font-weight: 700;
        }
        .stat-name {
          font-size: 22rpx;
          opacity: 0.9;
          margin-top: 6rpx;
        }
      }
      .stat-item:last-child {
        border-right: none;
      }
    }
  }

  .menu-card {
    background: #fff;
    border-radius: 20rpx;
    margin-top: 20rpx;
    padding: 0 30rpx;

    .menu-item {
      padding: 30rpx 0;
      border-bottom: 1px solid #f6f6f6;

      .menu-icon {
        width: 50rpx;
        font-size: 36rpx;
        margin-right: 20rpx;
      }
      .menu-name {
        flex: 1;
        font-size: 30rpx;
      }
      .menu-arrow {
        font-size: 40rpx;
        color: #ccc;
        font-style: normal;
      }
    }
    .menu-item:last-child {
      border-bottom: none;
    }
  }

  .logout-btn {
    margin-top: 24rpx;
    background: #fff;
    border-radius: 20rpx;
    text-align: center;
    padding: 28rpx 0;
    color: #ff3b30;
    font-size: 30rpx;
    font-weight: 600;
  }

  .version {
    text-align: center;
    color: #bbb;
    font-size: 24rpx;
    padding: 40rpx 0 60rpx;
  }
}
</style>
