<script setup>
import { ref, computed } from 'vue'
import AppHeader from './components/AppHeader.vue'
import BlogEditor from './components/BlogEditor.vue'
import AiSidebar from './components/AiSidebar.vue'
import { generateBlogSummary } from './services/aiService'

const blogData = ref({
  title: '',
  category: '',
  content: ''
})

const aiResult = ref({
  seoTitle: '',
  summary: '',
  tags: []
})

const isLoading = ref(false)
const errorMessage = ref('')

const charCount = computed(() => blogData.value.content.length)
const wordCount = computed(() => {
  const text = blogData.value.content.trim()
  return text ? text.split(/\s+/).length : 0
})

const handleGenerateAi = async () => {
  if (blogData.value.content.trim().length < 50) return

  isLoading.value = true
  errorMessage.value = ''

  try {
    const result = await generateBlogSummary(
      blogData.value.content,
      blogData.value.title,
      blogData.value.category
    )
    aiResult.value = result
  } catch (error) {
    console.error('Błąd AI:', error)
    errorMessage.value = error.message || 'Wystąpił problem z połączeniem z AI.'
    alert(`Błąd: ${errorMessage.value}`)
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="app-layout">
    <AppHeader :word-count="wordCount" :char-count="charCount" />
    
    <main class="main-container">
      <BlogEditor 
        v-model="blogData" 
        :is-loading="isLoading" 
        @generate="handleGenerateAi"
      />
      <AiSidebar 
        :result="aiResult" 
        :is-loading="isLoading" 
      />
    </main>
  </div>
</template>