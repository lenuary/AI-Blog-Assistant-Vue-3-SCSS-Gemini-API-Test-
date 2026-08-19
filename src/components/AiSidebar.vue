<script setup>
import { ref } from 'vue'

const props = defineProps({
  result: {
    type: Object,
    required: true
  },
  isLoading: {
    type: Boolean,
    default: false
  }
})

const copiedField = ref(null)

const copyToClipboard = async (text, fieldName) => {
  if (!text) return
  await navigator.clipboard.writeText(text)
  copiedField.value = fieldName
  setTimeout(() => {
    copiedField.value = null
  }, 2000)
}
</script>

<template>
  <aside class="sidebar-card">
    <!-- Stan pusty (przed pierwszym generowaniem) -->
    <div v-if="!result.summary && !isLoading" class="empty-state">
      <div class="empty-icon">🤖</div>
      <h3>Panel asystenta AI</h3>
      <p>Wpisz co najmniej 50 znaków w treści artykułu i kliknij <strong>„Generuj z AI”</strong>, aby otrzymać propozycje SEO i podsumowanie.</p>
    </div>

    <!-- Stan ładowania -->
    <div v-else-if="isLoading" class="loading-state">
      <div class="pulse-box"></div>
      <div class="pulse-box"></div>
      <div class="pulse-box small"></div>
      <p class="loading-text">AI analizuje artykuł...</p>
    </div>

    <!-- Wyniki -->
    <div v-else class="results-wrapper">
      <!-- Karta 1: Tytuł SEO -->
      <div class="result-block">
        <div class="block-header">
          <h4>Tytuł SEO</h4>
          <button 
            class="btn-copy" 
            @click="copyToClipboard(result.seoTitle, 'seoTitle')"
          >
            {{ copiedField === 'seoTitle' ? '✓ Skopiowano' : 'Kopiuj' }}
          </button>
        </div>
        <p class="result-content">{{ result.seoTitle }}</p>
      </div>

      <!-- Karta 2: Streszczenie -->
      <div class="result-block">
        <div class="block-header">
          <h4>Streszczenie</h4>
          <button 
            class="btn-copy" 
            @click="copyToClipboard(result.summary, 'summary')"
          >
            {{ copiedField === 'summary' ? '✓ Skopiowano' : 'Kopiuj' }}
          </button>
        </div>
        <p class="result-content">{{ result.summary }}</p>
      </div>

      <!-- Karta 3: Tagi -->
      <div class="result-block">
        <div class="block-header">
          <h4>Tagi</h4>
        </div>
        <div class="tags-container">
          <span 
            v-for="(tag, index) in result.tags" 
            :key="index" 
            class="tag-pill"
          >
            #{{ tag }}
          </span>
        </div>
      </div>
    </div>
  </aside>
</template>

<style lang="scss" scoped>
@use '../assets/styles/variables' as *;

.sidebar-card {
  background-color: $bg-card;
  border-radius: $radius-lg;
  padding: 2rem;
  box-shadow: $shadow-card;
  border: 1px solid $border-color;
  min-height: 480px;
}

.empty-state {
  text-align: center;
  padding: 4rem 1rem;
  color: $text-muted;

  .empty-icon {
    font-size: 3rem;
    margin-bottom: 1rem;
  }

  h3 {
    color: $text-main;
    font-size: 1.15rem;
    margin-bottom: 0.5rem;
  }

  p {
    font-size: 0.9rem;
    max-width: 320px;
    margin: 0 auto;
    line-height: 1.4;
  }
}

.results-wrapper {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.result-block {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  .block-header {
    display: flex;
    justify-content: space-between;
    align-items: center;

    h4 {
      font-size: 0.9rem;
      font-weight: 600;
      color: $text-main;
    }

    .btn-copy {
      background: none;
      border: none;
      color: $primary;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      padding: 0.2rem 0.4rem;
      border-radius: $radius-sm;

      &:hover {
        background-color: $bg-surface;
      }
    }
  }

  .result-content {
    background-color: $bg-surface;
    padding: 1rem;
    border-radius: $radius-md;
    font-size: 0.92rem;
    color: $text-main;
    line-height: 1.5;
  }
}

.tags-container {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  background-color: $bg-surface;
  padding: 1rem;
  border-radius: $radius-md;

  .tag-pill {
    background-color: #cbd5e1;
    color: $text-main;
    font-size: 0.8rem;
    font-weight: 600;
    padding: 0.35rem 0.75rem;
    border-radius: $radius-pill;
    text-transform: uppercase;
  }
}

// Efekt ładowania (Skeleton loader)
.loading-state {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 2rem 0;

  .pulse-box {
    height: 70px;
    background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%);
    background-size: 200% 100%;
    animation: pulse 1.5s infinite;
    border-radius: $radius-md;

    &.small {
      height: 40px;
    }
  }

  .loading-text {
    text-align: center;
    color: $text-muted;
    font-size: 0.875rem;
    margin-top: 1rem;
  }
}

@keyframes pulse {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
</style>