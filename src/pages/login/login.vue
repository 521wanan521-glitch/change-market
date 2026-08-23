<template>
  <view class="login-page">
    <view class="logo-area">
      <text class="logo">易换</text>
      <text class="slogan">闲置交易 · 轻松易换</text>
    </view>

    <view class="form-card">
      <view class="field">
        <text class="field-label">用户名</text>
        <input class="field-input" v-model="username" placeholder="请输入用户名" placeholder-class="ph" />
      </view>
      <view class="field">
        <text class="field-label">密码</text>
        <input class="field-input" v-model="password" type="password" placeholder="请输入密码" placeholder-class="ph" />
      </view>
      <view v-if="mode === 'register'" class="field">
        <text class="field-label">昵称</text>
        <input class="field-input" v-model="nickName" placeholder="选填，默认同用户名" placeholder-class="ph" />
      </view>

      <view class="submit-btn" @click="submit">{{ mode === 'login' ? '登 录' : '注 册' }}</view>

      <view class="switch" @click="toggleMode">
        {{ mode === 'login' ? '没有账号？去注册' : '已有账号？去登录' }}
      </view>
    </view>

    <view class="guest" @click="guestLogin">游客模式（跳过登录）</view>
  </view>
</template>

<script>
import { login, register } from '@/api/index'

export default {
  data() {
    return {
      mode: 'login',
      username: '',
      password: '',
      nickName: ''
    }
  },
  methods: {
    toggleMode() {
      this.mode = this.mode === 'login' ? 'register' : 'login'
    },
    async submit() {
      if (!this.username.trim() || !this.password) {
        uni.showToast({ title: '请输入用户名和密码', icon: 'none' })
        return
      }
      try {
        if (this.mode === 'login') {
          await login({ username: this.username.trim(), password: this.password })
        } else {
          await register({ username: this.username.trim(), password: this.password, nickName: this.nickName.trim() })
        }
        uni.showToast({ title: this.mode === 'login' ? '登录成功' : '注册成功', icon: 'success' })
        setTimeout(() => uni.switchTab({ url: '/pages/index/index' }), 500)
      } catch (e) {
        // 错误已由 request 层 toast
      }
    },
    guestLogin() {
      uni.switchTab({ url: '/pages/index/index' })
    }
  }
}
</script>

<style lang="scss" scoped>
.login-page {
  min-height: 100vh;
  background: linear-gradient(160deg, #ff6a00 0%, #ff8a3d 55%, #f5f6f8 55.1%);
  padding: 0 48rpx;

  .logo-area {
    padding: 140rpx 0 60rpx;
    color: #fff;

    .logo {
      font-size: 72rpx;
      font-weight: 800;
      display: block;
      letter-spacing: 4rpx;
    }
    .slogan {
      font-size: 28rpx;
      opacity: 0.9;
      margin-top: 12rpx;
      display: block;
    }
  }

  .form-card {
    background: #fff;
    border-radius: 24rpx;
    padding: 40rpx 36rpx;
    box-shadow: 0 12rpx 40rpx rgba(255, 106, 0, 0.18);

    .field {
      margin-bottom: 30rpx;

      .field-label {
        font-size: 26rpx;
        color: #606266;
        display: block;
        margin-bottom: 12rpx;
      }
      .field-input {
        background: #f5f6f8;
        border-radius: 14rpx;
        padding: 22rpx 24rpx;
        font-size: 30rpx;
      }
      .ph {
        color: #c0c4cc;
      }
    }

    .submit-btn {
      height: 92rpx;
      line-height: 92rpx;
      text-align: center;
      color: #fff;
      font-size: 32rpx;
      font-weight: 600;
      border-radius: 46rpx;
      background: linear-gradient(90deg, #ff6a00, #ff8a3d);
      box-shadow: 0 8rpx 20rpx rgba(255, 106, 0, 0.3);
      margin-top: 10rpx;
    }

    .switch {
      text-align: center;
      color: #909399;
      font-size: 26rpx;
      margin-top: 30rpx;
    }
  }

  .guest {
    text-align: center;
    color: #a8abb2;
    font-size: 26rpx;
    margin-top: 40rpx;
  }
}
</style>
