<script setup>
defineProps({
  wordCount: {
    type: Number,
    default: 0
  },
  charCount: {
    type: Number,
    default: 0
  }
})
</script>

<template>
  <header class="app-header">
    <div class="header-inner">
      <div class="logo">
        <span class="logo-icon">✨</span>
        <h1 class="logo-text">AI Blog Assistant</h1>
      </div>
      <div class="stats">
        <span>Słowa: <strong>{{ wordCount }}</strong></span>
        <span class="divider">|</span>
        <span>Znaki: <strong>{{ charCount }}</strong></span>
      </div>
    </div>
  </header>
</template>

<style lang="scss" scoped>
@use '../assets/styles/variables' as *;

.app-header {
  background-color: $bg-card;
  border-bottom: 1px solid $border-color;
  padding: 1rem 1.5rem;

  .header-inner {
    max-width: 1380px;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .logo {
    display: flex;
    align-items: center;
    gap: 0.5rem;

    .logo-icon {
      font-size: 1.25rem;
    }

    .logo-text {
      font-size: 1.25rem;
      font-weight: 700;
      color: $text-main;
    }
  }

  .stats {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    color: $text-muted;
    font-size: 0.875rem;

    strong {
      color: $text-main;
    }

    .divider {
      color: $border-color;
    }
  }
}
</style>