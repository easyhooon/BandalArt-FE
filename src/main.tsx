import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { inject } from '@vercel/analytics'
import App from './App'
import './styles.css'

// UTM 필터는 Vercel 유료 플랜 기능이라, 스토리 QR 방문은 별도 경로로 바꿔 집계한다.
inject({
  beforeSend: (event) => {
    const url = new URL(event.url)
    if (url.searchParams.get('utm_source') !== 'story_qr') return event
    return { ...event, url: `${url.origin}/story-qr` }
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
