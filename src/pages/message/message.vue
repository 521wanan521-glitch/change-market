<template>
  <view class="message-page">
    <!-- 通知条 -->
    <view class="notice-bar">
      <text class="notice-icon">📢</text>
      <text class="notice-text">系统通知: 欢迎使用易换, 请谨防网络诈骗</text>
    </view>

    <!-- 消息入口 -->
    <view class="msg-entry-grid">
      <view class="msg-entry" @click="goNotice">
        <text class="entry-icon">❤️</text>
        <text class="entry-name">互动消息</text>
      </view>
      <view class="msg-entry" @click="goNotice">
        <text class="entry-icon">💰</text>
        <text class="entry-name">交易通知</text>
      </view>
      <view class="msg-entry" @click="goNotice">
        <text class="entry-icon">🛡️</text>
        <text class="entry-name">系统助手</text>
      </view>
    </view>

    <!-- 会话列表 -->
    <view class="conv-list">
      <view
        v-for="conv in conversations"
        :key="conv.id"
        class="conv-item"
        @click="goChat(conv)"
      >
        <view class="avatar-wrap">
          <image class="avatar" :src="conv.avatar" mode="aspectFill" />
          <view v-if="conv.unread" class="badge">{{ conv.unread }}</view>
        </view>
        <view class="conv-main">
          <view class="conv-head">
            <text class="nick">{{ conv.nickName }}</text>
            <text class="time">{{ conv.time }}</text>
          </view>
          <view class="conv-preview text-ellipsis">{{ conv.lastMessage }}</view>
          <view class="conv-goods flex">
            <text class="goods-badge">宝贝</text>
            <text class="goods-title text-ellipsis">{{ conv.goodsTitle }}</text>
          </view>
        </view>
      </view>
      <view v-if="!conversations.length" class="empty">
        <text class="empty-icon">💬</text>
        <text class="empty-text">暂无会话</text>
      </view>
    </view>
  </view>
</template>

<script>
import { getConversations } from '@/api/index'
import { useAppStore } from '@/store/index'

export default {
  data() {
    return {
      conversations: []
    }
  },
  onShow() {
    this.fetchConversations()
  },
  methods: {
    async fetchConversations() {
      this.conversations = await getConversations()
      const store = useAppStore()
      store.refreshUnread()
    },
    goChat(conv) {
      uni.navigateTo({
        url: '/pages/chat/chat?id=' + conv.id + '&nick=' + conv.nickName
      })
    },
    goNotice() {
      uni.showToast({ title: '演示数据', icon: 'none' })
    }
  }
}
</script>

<style lang="scss" scoped>
.message-page {
  padding: 20rpx 24rpx;

  .notice-bar {
    display: flex;
    align-items: center;
    background: #fff8f0;
    border-radius: 12rpx;
    padding: 16rpx 20rpx;
    margin-bottom: 20rpx;

    .notice-icon {
      margin-right: 12rpx;
    }
    .notice-text {
      font-size: 24rpx;
      color: #b26a00;
    }
  }

  .msg-entry-grid {
    display: flex;
    background: #fff;
    border-radius: 20rpx;
    padding: 26rpx 0;
    margin-bottom: 20rpx;
    box-shadow: 0 2rpx 12rpx rgba(31, 35, 41, 0.04);

    .msg-entry {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;

      .entry-icon {
        font-size: 44rpx;
        margin-bottom: 10rpx;
      }
      .entry-name {
        font-size: 24rpx;
        color: #666;
      }
    }
  }

  .conv-list {
    .conv-item {
      display: flex;
      background: #fff;
      border-radius: 20rpx;
      padding: 24rpx;
      margin-bottom: 16rpx;
      box-shadow: 0 2rpx 12rpx rgba(31, 35, 41, 0.04);

      .avatar-wrap {
        position: relative;
        width: 96rpx;
        height: 96rpx;
        margin-right: 20rpx;

        .avatar {
          width: 96rpx;
          height: 96rpx;
          border-radius: 12rpx;
        }
        .badge {
          position: absolute;
          top: -12rpx;
          right: -12rpx;
          min-width: 34rpx;
          height: 34rpx;
          background: #ff3b30;
          color: #fff;
          border-radius: 20rpx;
          font-size: 22rpx;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 8rpx;
        }
      }

      .conv-main {
        flex: 1;
        overflow: hidden;

        .conv-head {
          display: flex;
          justify-content: space-between;
          align-items: center;

          .nick {
            font-size: 30rpx;
            font-weight: 600;
          }
          .time {
            font-size: 22rpx;
            color: #bbb;
          }
        }

        .conv-preview {
          font-size: 26rpx;
          color: #999;
          margin-top: 6rpx;
          max-width: 100%;
        }

        .conv-goods {
          margin-top: 10rpx;
          background: #f7f7f7;
          border-radius: 8rpx;
          padding: 8rpx 14rpx;

          .goods-badge {
            font-size: 20rpx;
            color: #ff6a00;
            background: #fff3e8;
            padding: 2rpx 8rpx;
            border-radius: 6rpx;
            margin-right: 10rpx;
            flex-shrink: 0;
          }
          .goods-title {
            font-size: 24rpx;
            color: #888;
            min-width: 0;
            flex: 1;
          }
        }
      }
    }

    .empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding-top: 120rpx;
      .empty-icon {
        font-size: 120rpx;
      }
      .empty-text {
        color: #999;
        font-size: 28rpx;
        margin-top: 20rpx;
      }
    }
  }
}
</style>
