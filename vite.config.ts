import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 로컬 개발 서버와 GitHub Pages(정적 호스팅) 배포 양쪽에서
// 정상적으로 동작하도록 상대 경로(base: './')를 사용한다.
export default defineConfig({
  plugins: [react()],
  base: './',
})
