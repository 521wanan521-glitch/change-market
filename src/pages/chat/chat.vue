<template>
  <view class="chat-page">
    <!-- 商品卡片(会话上下文) -->
    <view v-if="goods" class="goods-ref" @click="goGoodsDetail">
      <image class="g-img" :src="goods.images[0]" mode="aspectFill" />
      <view class="g-info">
        <text class="g-title text-2lines">{{ goods.title }}</text>
        <text class="g-price">¥{{ goods.price }}</text>
      </view>
      <text class="g-status">查看宝贝 ›</text>
    </view>

    <!-- 消息列表 -->
    <scroll-view scroll-y class="msg-list" :scroll-into-view="scrollIntoView">
      <view
        v-for="msg in messages"
        :key="msg.id"
        :id="'msg-' + msg.id"
        class="msg-row"
        :class="{ mine: msg.fromId === 1 }"
      >
        <image
          class="msg-avatar"
          :src="msg.fromId === 1 ? myAvatar : oppAvatar"
          mode="aspectFill"
        />
        <view class="bubble">
          <text class="msg-text">{{ msg.content }}</text>
        </view>
      </view>
    </scroll-view>

    <!-- 输入栏 -->
    <view class="input-bar">
      <input
        class="chat-input"
        v-model="draft"
        confirm-type="send"
        placeholder="说点什么..."
        placeholder-class="ph"
        @confirm="send"
      />
      <view class="send-btn" @click="send">发送</view>
    </view>
  </view>
</template>

<script>
import { getMessages, sendMessage, getGoodsDetail } from '@/api/index'
import mockDB from '@/utils/mock'

export default {
  data() {
    return {
      convId: 1,
      nick: '',
      goods: null,
      messages: [],
      draft: '',
      scrollIntoView: '',
      myAvatar: mockDB.users[0].avatar,
      oppAvatar: mockDB.users[2].avatar
    }
  },
  onLoad(options) {
    this.convId = options.id || 1
    this.nick = options.nick || '对方'
    uni.setNavigationBarTitle({ title: this.nick })
    this.oppAvatar = mockDB.users[2].avatar
    this.fetchMessages()
    this.fetchGoods()
  },
  methods: {
    async fetchMessages() {
      this.messages = await getMessages(this.convId)
    },
    async fetchGoods() {
      try {
        const conv = mockDB.conversations.find((c) => c.id === this.convId)
        if (conv) {
          this.goods = await getGoodsDetail(conv.goodsId)
        }
      } catch (e) {
        // ignore
      }
    },
    send() {
      const content = this.draft.trim()
      if (!content) return
      const msg = {
        id: Date.now(),
        fromId: 1,
        toId: 2,
        content
      }
      this.messages.push(msg)
      this.draft = ''
      this.scrollToBottom()
      // 模拟对方稍后回复
      setTimeout(() => {
        const reply = {
          id: Date.now(),
          fromId: 2,
          toId: 1,
          content: '收到, 我们再看看～'
        }
        this.messages.push(reply)
        this.scrollToBottom()
      }, 1200)
    },
    scrollToBottom() {
      const last = this.messages[this.messages.length - 1]
      if (last) {
        this.scrollIntoView = 'msg-' + last.id
      }
    },
    goGoodsDetail() {
      if (this.goods) {
        uni.navigateTo({ url: '/pages/detail/detail?id=' + this.goods.id })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.chat-page {
  display: flex;
  flex-direction: column;
  height: 100vh;

  .goods-ref {
    display: flex;
    align-items: center;
    background: #fff;
    padding: 16rpx 24rpx;
    border-bottom: 1px solid #f0f0f0;

    .g-img {
      width: 96rpx;
      height: 96rpx;
      border-radius: 10rpx;
      background: #f0f0f0;
    }
    .g-info {
      flex: 1;
      margin-left: 16rpx;

      .g-title {
        font-size: 26rpx;
        color: #333;
        line-height: 1.4;
      }
      .g-price {
        color: #ff3b30;
        font-size: 30rpx;
        font-weight: 700;
        margin-top: 4rpx;
        display: block;
      }
    }
    .g-status {
      font-size: 24rpx;
      color: #999;
    }
  }

  .msg-list {
    flex: 1;
    padding: 24rpx;
    box-sizing: border-box;

    .msg-row {
      display: flex;
      margin-bottom: 30rpx;

      .msg-avatar {
        width: 72rpx;
        height: 72rpx;
        border-radius: 10rpx;
        background: #eee;
        flex-shrink: 0;
      }
      .bubble {
        max-width: 70%;
        margin-left: 16rpx;
        background: #fff;
        border-radius: 16rpx;
        padding: 20rpx 24rpx;
        display: flex;
        align-items: center;

        .msg-text {
          font-size: 28rpx;
          color: #333;
        }
      }

      &.mine {
        flex-direction: row-reverse;

        .bubble {
          margin-left: 0;
          margin-right: 16rpx;
          background: #95ec69;
        }
      }
    }
  }

  .input-bar {
    display: flex;
    align-items: center;
    padding: 16rpx 24rpx;
    padding-bottom: calc(16rpx + env(safe-area-inset-bottom));
    background: #f7f7f7;
    border-top: 1px solid #eee;

    .chat-input {
      flex: 1;
      background: #fff;
      border-radius: 32rpx;
      padding: 16rpx 28rpx;
      font-size: 28rpx;
    }
    .ph {
      color: #999;
    }
    .send-btn {
      color: #ff6a00;
      font-size: 28rpx;
      font-weight: 600;
      margin-left: 20rpx;
      background: #fff3e8;
      padding: 14rpx 32rpx;
      border-radius: 32rpx;
    }
  }
}
</style>
