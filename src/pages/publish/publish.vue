<template>
  <view class="publish-page">
    <!-- 图片上传 -->
    <view class="card">
      <view class="upload-grid">
        <view v-for="(img, i) in images" :key="i" class="upload-item">
          <image :src="img" class="upload-img" mode="aspectFill" />
          <view class="del" @click.stop="removeImage(i)">×</view>
        </view>
        <view v-if="images.length < 9" class="upload-add" @click="chooseImage">
          <text class="add-icon">＋</text>
          <text class="add-text">{{ images.length }}/9</text>
        </view>
      </view>
    </view>

    <!-- 商品信息 -->
    <view class="card">
      <input class="f-input title-input" v-model="form.title" placeholder="标题: 描述宝贝卖点(必填)" placeholder-class="ph" maxlength="60" />
      <view class="line"></view>
      <textarea
        class="f-textarea"
        v-model="form.desc"
        placeholder="描述物品成色、入手渠道、使用感受(选填)"
        placeholder-class="ph"
        :maxlength="500"
        auto-height
      />
    </view>

    <!-- 价格 -->
    <view class="card price-row">
      <text class="label">价格(元)</text>
      <input class="f-input price-input" v-model="form.price" type="digit" placeholder="¥ 0.00" placeholder-class="ph-r" />
    </view>

    <!-- 成色 -->
    <view class="card">
      <text class="label">宝贝成色</text>
      <view class="option-list">
        <view
          v-for="c in conditions"
          :key="c"
          class="option-item"
          :class="{ active: form.condition === c }"
          @click="form.condition = c"
        >
          {{ c }}
        </view>
      </view>
    </view>

    <!-- 分类 -->
    <view class="card">
      <text class="label">选择分类</text>
      <view class="option-list">
        <view
          v-for="cat in categories"
          :key="cat.id"
          class="option-item"
          :class="{ active: form.categoryId === cat.id }"
          @click="form.categoryId = cat.id"
        >
          {{ cat.icon }} {{ cat.name }}
        </view>
      </view>
    </view>

    <!-- 同城/位置 -->
    <view class="card flex-between">
      <text class="label">发布位置</text>
      <view class="flex">
        <input class="f-input loc-input" v-model="form.location" placeholder="如: 杭州" placeholder-class="ph-r" />
      </view>
    </view>

    <!-- 提交 -->
    <view class="submit-wrapper">
      <button class="submit-btn theme-bg" @click="submit">立即发布</button>
    </view>
  </view>
</template>

<script>
import { publishGoods, uploadImage } from '@/api/index'

export default {
  data() {
    return {
      images: [],
      categories: [
        { id: 2, name: '手机数码', icon: '📱' },
        { id: 3, name: '服饰鞋包', icon: '👗' },
        { id: 4, name: '美妆个护', icon: '💄' },
        { id: 5, name: '图书文娱', icon: '📚' },
        { id: 6, name: '家居日用', icon: '🏠' },
        { id: 7, name: '运动户外', icon: '⚽' },
        { id: 8, name: '母婴玩具', icon: '🧸' },
        { id: 9, name: '其他', icon: '📦' }
      ],
      conditions: ['全新', '几乎全新', '九五新', '九成新', '有使用痕迹'],
      form: {
        title: '',
        desc: '',
        price: '',
        condition: '九成新',
        categoryId: 2,
        location: '杭州'
      }
    }
  },
  methods: {
    chooseImage() {
      const remain = 9 - this.images.length
      uni.chooseImage({
        count: remain,
        sizeType: ['compressed'],
        sourceType: ['album', 'camera'],
        success: (res) => {
          // 真机本地路径可直接预览; mock 下图中 mock 会处理
          const paths = res.tempFilePaths || []
          // 预览模式下直接把本地路径放入数组(发布逻辑会原样保存)
          this.images = this.images.concat(paths)
        }
      })
    },
    removeImage(i) {
      this.images.splice(i, 1)
    },
    async submit() {
      const title = this.form.title.trim()
      const price = parseFloat(this.form.price)
      if (!title) {
        uni.showToast({ title: '请填写商品标题', icon: 'none' })
        return
      }
      if (!price || isNaN(price) || price <= 0) {
        uni.showToast({ title: '请填写正确的价格', icon: 'none' })
        return
      }
      if (!this.images.length) {
        uni.showToast({ title: '请至少上传一张图片', icon: 'none' })
        return
      }

      uni.showLoading({ title: '发布中...' })
      try {
        // 先上传图片（mock 模式直接用本地路径）
        const uploaded = []
        for (const img of this.images) {
          const url = await uploadImage(img)
          uploaded.push(url)
        }
        await publishGoods({
          title,
          desc: this.form.desc.trim(),
          price,
          images: uploaded,
          condition: this.form.condition,
          categoryId: this.form.categoryId,
          location: this.form.location
        })
        uni.hideLoading()
        uni.showToast({ title: '发布成功', icon: 'success' })
        setTimeout(() => {
          uni.switchTab({ url: '/pages/index/index' })
        }, 600)
      } catch (e) {
        uni.hideLoading()
        uni.showToast({ title: '发布失败', icon: 'none' })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.publish-page {
  padding: 20rpx 24rpx 120rpx;

  .card {
    background: #fff;
    border-radius: 20rpx;
    padding: 24rpx;
    margin-bottom: 20rpx;
    box-shadow: 0 2rpx 12rpx rgba(31, 35, 41, 0.04);

    .line {
      height: 1px;
      background: #f0f0f0;
      margin: 20rpx 0;
    }

    .f-input {
      font-size: 28rpx;
      width: 100%;
    }
    .title-input {
      height: 44rpx;
    }
    .f-textarea {
      width: 100%;
      font-size: 28rpx;
      min-height: 120rpx;
    }
    .ph {
      color: #999;
    }
    .ph-r {
      color: #999;
    }
    .label {
      font-size: 28rpx;
      font-weight: 600;
      display: block;
      margin-bottom: 16rpx;
    }
    .price-row {
      display: flex;
      align-items: center;
      .price-input {
        font-size: 36rpx;
        color: #ff3b30;
        font-weight: 700;
      }
    }
    .loc-input {
      text-align: right;
      font-size: 28rpx;
    }

    .option-list {
      display: flex;
      flex-wrap: wrap;
      gap: 16rpx;

      .option-item {
        background: #f5f5f5;
        padding: 12rpx 26rpx;
        border-radius: 30rpx;
        font-size: 26rpx;
        color: #555;
      }
      .option-item.active {
        background: #fff3e8;
        color: #ff6a00;
        font-weight: 600;
      }
    }

    .upload-grid {
      display: flex;
      flex-wrap: wrap;

      .upload-item {
        width: 200rpx;
        height: 200rpx;
        margin: 0 16rpx 16rpx 0;
        position: relative;

        .upload-img {
          width: 100%;
          height: 100%;
          border-radius: 12rpx;
        }
        .del {
          position: absolute;
          top: -12rpx;
          right: -12rpx;
          width: 40rpx;
          height: 40rpx;
          background: rgba(0, 0, 0, 0.6);
          color: #fff;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 30rpx;
        }
      }

      .upload-add {
        width: 200rpx;
        height: 200rpx;
        background: #f7f7f7;
        border: 2rpx dashed #ccc;
        border-radius: 12rpx;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;

        .add-icon {
          font-size: 80rpx;
          color: #ccc;
          line-height: 1;
        }
        .add-text {
          font-size: 22rpx;
          color: #ccc;
          margin-top: 10rpx;
        }
      }
    }
  }

  .submit-wrapper {
    margin-top: 20rpx;
    .submit-btn {
      width: 100%;
      height: 92rpx;
      border-radius: 46rpx;
      color: #fff;
      font-size: 32rpx;
      font-weight: 600;
      border: none;
      line-height: 92rpx;
      background: linear-gradient(90deg, #ff6a00, #ff8a3d);
      box-shadow: 0 8rpx 20rpx rgba(255, 106, 0, 0.28);
      &::after {
        border: none;
      }
    }
  }
}
</style>
