<script setup lang="ts">
import GlobalHeader from '@/components/GlobalHeader.vue'
import GlobalFooter from '@/components/GlobalFooter.vue'
</script>

<template>
  <a-layout class="basic-layout">
    <a-layout-header class="basic-layout__header">
      <GlobalHeader />
    </a-layout-header>

    <a-layout-content class="basic-layout__content">
      <router-view />
    </a-layout-content>

    <GlobalFooter />
  </a-layout>
</template>

<style scoped>
.basic-layout {
  min-height: 100vh;
  background: #f5f5f5;
}

.basic-layout__header {
  background: #fff;
  padding: 0 16px;
  border-bottom: 1px solid #f0f0f0;
}

.basic-layout__content {
  padding: 16px;
  /* 为固定底部留出空间，避免内容被遮挡 */
  padding-bottom: 80px;
}

@media (min-width: 768px) {
  .basic-layout__content {
    padding: 24px;
    padding-bottom: 96px;
  }
}
</style>
