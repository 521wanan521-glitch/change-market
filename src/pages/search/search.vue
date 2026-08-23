<template>
  <view class="search-page">
    <!-- 搜索框 -->
    <view class="search-head">
      <input
        class="search-input"
        v-model="keyword"
        confirm-type="search"
        placeholder="搜索想买的闲置"
        placeholder-class="ph"
        @confirm="doSearch"
        @input="onInput"
      />
      <text class="search-btn" @click="doSearch">搜索</text>
    </view>

    <!-- 历史搜索 -->
    <view v-if="!searched && history.length" class="history">
      <view class="section-title flex-between">
        <text class="title-text">历史搜索</text>
        <text class="clear-btn" @click="clearHistory">清空</text>
      </view>
      <view class="history-tags">
        <text v-for="(h, i) in history" :key="i" class="h-tag" @click="tapHistory(h)">{{ h }}</text>
      </view>
    </view>

    <!-- 热门搜索 -->
    <view v-if="!searched" class="history">
      <view class="section-title">
        <text class="title-text">热门搜索</text>
      </view>
      <view class="history-tags">
        <text v-for="(h, i) in hotWords" :key="i" class="h-tag hot" @click="tapHistory(h)">{{ h }}</text>
      </view>
    </view>

    <!-- 搜索结果 -->
    <view v-if="searched" class="result">
      <view class="result-head">
        <text>共找到 {{ resultList.length }} 件相关闲置</text>
      </view>
      <view class="result-grid">
        <view v-for="g in resultList" :key="g.id" class="goods-item">
          <goods-card :goods="g" />
        </view>
      </view>
      <view v-if="!resultList.length" class="empty">
        <text class="empty-icon">🔍</text>
        <text class="empty-text">没找到相关商品, 换个关键词试试</text>
      </view>
    </view>
  </view>
</template>

<script>
import { getGoodsList, getSearchHistory, addSearchHistory } from '@/api/index'

export default {
  data() {
    return {
      keyword: '',
      searched: false,
      history: [],
      hotWords: ['iPhone', '小米', 'Kindle', '相机', '球鞋', '戴森', 'switch'],
      resultList: []
    }
  },
  onLoad() {
    this.history = getSearchHistory()
  },
  methods: {
    onInput(e) {
      // 实时搜索轻量版本: 简单过滤
      this.keyword = e.detail.value
      if (this.keyword) {
        this.searched = true
        this.doSearch()
      } else {
        this.searched = false
      }
    },
    async doSearch() {
      const kw = (this.keyword || '').trim()
      if (!kw) {
        uni.showToast({ title: '请输入搜索关键词', icon: 'none' })
        return
      }
      addSearchHistory(kw)
      this.history = getSearchHistory()
      this.searched = true
      const list = await getGoodsList({ keyword: kw })
      this.resultList = list
    },
    tapHistory(kw) {
      this.keyword = kw
      this.doSearch()
    },
    clearHistory() {
      uni.removeStorageSync('searchHistory')
      this.history = []
    }
  }
}
</script>

<style lang="scss" scoped>
.search-page {
  padding: 20rpx 24rpx;

  .search-head {
    display: flex;
    align-items: center;

    .search-input {
      flex: 1;
      background: #f5f5f5;
      border-radius: 32rpx;
      padding: 16rpx 28rpx;
      font-size: 28rpx;
    }
    .ph {
      color: #999;
    }
    .search-btn {
      color: #ff6a00;
      font-size: 28rpx;
      margin-left: 20rpx;
      font-weight: 600;
    }
  }

  .history {
    margin-top: 30rpx;

    .section-title {
      .title-text {
        font-size: 28rpx;
        font-weight: 600;
      }
      .clear-btn {
        font-size: 24rpx;
        color: #999;
      }
    }

    .history-tags {
      display: flex;
      flex-wrap: wrap;
      margin-top: 16rpx;
      gap: 20rpx;

      .h-tag {
        background: #fff;
        border-radius: 30rpx;
        padding: 12rpx 28rpx;
        font-size: 26rpx;
        color: #555;
      }
      .h-tag.hot {
        background: #fff3e8;
        color: #ff6a00;
      }
    }
  }

  .result {
    margin-top: 10rpx;

    .result-grid {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;

      .goods-item {
        width: calc(50% - 10rpx);
        margin-bottom: 20rpx;
      }
    }

    .result-head {
      font-size: 24rpx;
      color: #999;
      padding: 10rpx 0 20rpx;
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
