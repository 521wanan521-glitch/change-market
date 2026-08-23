<template>
  <view class="my-goods-page">
    <!-- 类型切换 -->
    <view class="type-tabs">
      <view
        v-for="t in tabs"
        :key="t.key"
        class="type-tab"
        :class="{ active: currentType === t.key }"
        @click="switchType(t.key)"
      >
        {{ t.name }}
      </view>
    </view>

    <!-- 商品列表 -->
    <view class="goods-list">
      <view v-for="g in list" :key="g.id" class="goods-item">
        <goods-card :goods="g" />
      </view>
      <view v-if="!list.length" class="empty">
        <text class="empty-icon">{{ emptyIcon }}</text>
        <text class="empty-text">{{ emptyText }}</text>
      </view>
    </view>
  </view>
</template>

<script>
import { getMyPublishedGoods, getLikedGoodsList, getFootprints, getGoodsList } from '@/api/index'

export default {
  data() {
    return {
      currentType: 'sell',
      tabs: [
        { key: 'sell', name: '我发布的' },
        { key: 'buy', name: '我买到的' },
        { key: 'like', name: '我想要的' },
        { key: 'footprint', name: '浏览足迹' }
      ],
      list: [],
      emptyIcon: '📦',
      emptyText: '空空如也'
    }
  },
  onLoad(options) {
    if (options.type) {
      this.currentType = options.type
      // footprint 页面复用
    }
  },
  onShow() {
    this.fetchList()
  },
  methods: {
    async fetchList() {
      switch (this.currentType) {
        case 'sell':
          this.list = await getMyPublishedGoods()
          this.emptyIcon = '📦'
          this.emptyText = '还没有发布过闲置'
          break
        case 'buy':
          this.list = await getGoodsList()
          this.list = this.list.slice(1, 2)
          this.emptyIcon = '🛍️'
          this.emptyText = '还没有买到东西'
          break
        case 'like':
          this.list = await getLikedGoodsList()
          this.emptyIcon = '❤️'
          this.emptyText = '还没有想要的'
          break
        case 'footprint':
          this.list = await getFootprints()
          this.emptyIcon = '👣'
          this.emptyText = '还没有浏览足迹'
          break
      }
    },
    switchType(key) {
      if (key === this.currentType) return
      this.currentType = key
      this.fetchList()
    }
  }
}
</script>

<style lang="scss" scoped>
.my-goods-page {
  .type-tabs {
    display: flex;
    background: #fff;
    padding: 20rpx 0;

    .type-tab {
      flex: 1;
      text-align: center;
      font-size: 28rpx;
      color: #666;

      &.active {
        color: #ff6a00;
        font-weight: 600;
      }
    }
  }

  .goods-list {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    padding: 20rpx 24rpx 140rpx;

    .goods-item {
      width: calc(50% - 10rpx);
      margin-bottom: 20rpx;
    }

    .empty {
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding-top: 140rpx;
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
