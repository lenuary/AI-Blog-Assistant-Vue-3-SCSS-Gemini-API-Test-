<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: Object,
    required: true
  },
  isLoading: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue', 'generate'])

const isButtonDisabled = computed(() => {
  return props.modelValue.content.trim().length < 50 || props.isLoading
})

const handleInput = (field, value) => {
  emit('update:modelValue', {
    ...props.modelValue,
    [field]: value
  })
}

const handleReset = () => {
  emit('update:modelValue', {
    title: '',
    category: '',
    content: ''
  })
}
</script>

<template>
  <section class="editor-card">
    <div class="form-group">
      <label for="post-title">Pole Tytułu</label>
      <input
        id="post-title"
        type="text"
        :value="modelValue.title"
        @input="handleInput('title', $event.target.value)"
        placeholder="Wpisz swój tytuł"
        class="form-control"
      />
    </div>

    <div class="form-group">
      <label for="post-category">Kategoria</label>
      <select
        id="post-category"
        :value="modelValue.category"
        @change="handleInput('category', $event.target.value)"
        class="form-control select"
      >
        <option value="" disabled selected>Wybierz kategorię ▾</option>
        <option value="technologia">Technologia</option>
        <option value="biznes">Biznes</option>
        <option value="marketing">Marketing</option>
        <option value="programowanie">Programowanie</option>
      </select>
    </div>

    <div class="form-group">
      <div class="label-row">
        <label for="post-content">Treść artykułu</label>
        <span class="hint" :class="{ 'valid': modelValue.content.length >= 50 }">
          {{ modelValue.content.length }} / 50 znaków
        </span>
      </div>
      <textarea
        id="post-content"
        :value="modelValue.content"
        @input="handleInput('content', $event.target.value)"
        placeholder="Wpisz treść artykułu (minimum 50 znaków)..."
        rows="10"
        class="form-control textarea"
      ></textarea>
    </div>

    <div class="actions">
      <button
        type="button"
        class="btn btn-secondary"
        @click="handleReset"
        :disabled="isLoading || (!modelValue.title && !modelValue.content)"
      >
        Wyczyść
      </button>

      <button
        type="button"
        class="btn btn-primary"
        :disabled="isButtonDisabled"
        @click="$emit('generate')"
      >
        <span v-if="isLoading" class="spinner"></span>
        <span v-else>Generuj z AI</span>
      </button>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use '../assets/styles/variables' as *;

.editor-card {
  background-color: $bg-card;
  border-radius: $radius-lg;
  padding: 2rem;
  box-shadow: $shadow-card;
  border: 1px solid $border-color;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  .label-row {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .hint {
      font-size: 0.75rem;
      color: $text-muted;

      &.valid {
        color: #10b981; // zielony akcent po przekroczeniu 50 znaków
        font-weight: 600;
      }
    }
  }

  label {
    font-size: 0.9rem;
    font-weight: 600;
    color: $text-main;
  }
}

.form-control {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid $border-color;
  border-radius: $radius-md;
  font-size: 0.95rem;
  color: $text-main;
  background-color: $bg-card;
  transition: all 0.2s ease;
  font-family: inherit;

  &::placeholder {
    color: $text-placeholder;
  }

  &:focus {
    outline: none;
    border-color: $primary;
    box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.15);
  }

  &.select {
    cursor: pointer;
    appearance: none;
    background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
    background-repeat: no-repeat;
    background-position: right 1rem center;
    background-size: 1em;
  }

  &.textarea {
    resize: vertical;
    min-height: 180px;
  }
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 0.5rem;
}

.btn {
  padding: 0.75rem 1.5rem;
  font-size: 0.95rem;
  font-weight: 600;
  border-radius: $radius-md;
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;

  &-secondary {
    background-color: transparent;
    color: $text-muted;

    &:hover:not(:disabled) {
      background-color: $bg-surface;
      color: $text-main;
    }
  }

  &-primary {
    background-color: $primary;
    color: #ffffff;

    &:hover:not(:disabled) {
      background-color: $primary-hover;
    }

    &:disabled {
      background-color: $primary-disabled;
      cursor: not-allowed;
    }
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
}

.spinner {
  width: 1rem;
  height: 1rem;
  border: 2px solid #ffffff;
  border-top-color: transparent;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>