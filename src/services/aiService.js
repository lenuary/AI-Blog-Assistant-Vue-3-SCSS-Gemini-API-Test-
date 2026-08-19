export async function generateBlogSummary(content, title = '', category = '') {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY

  if (!apiKey) {
    throw new Error('Brak klucza API w pliku .env.local')
  }

  const prompt = `Jesteś asystentem redaktora. Przeanalizuj poniższy tekst i zwróć wyłącznie czysty obiekt JSON (bez znaczników markdown \`\`\`json):
{
  "seoTitle": "Chwytliwy nagłówek SEO do 70 znaków",
  "summary": "Krótkie streszczenie w 2-3 zdaniach",
  "tags": ["tag1", "tag2", "tag3"]
}

Kategoria: ${category || 'Ogólna'}
Tytuł: ${title || 'Brak'}
Treść:
${content}`

  // Zaktualizowany model: gemini-3.6-flash
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: 'application/json'
        }
      })
    }
  )

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.error?.message || `Błąd API (${response.status})`)
  }

  const data = await response.json()
  const rawText = data.candidates[0]?.content?.parts[0]?.text

  return JSON.parse(rawText)
}