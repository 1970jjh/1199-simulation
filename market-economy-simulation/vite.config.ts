import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(() => {
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      // 보안: API 키를 define 으로 주입하지 마세요. 값이 브라우저 번들(JS)에 그대로 노출됩니다.
      // 키가 필요한 호출은 서버 함수(api/)에서 환경변수로만 읽습니다.
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      },
      build: {
        outDir: 'dist',
        sourcemap: false,
      }
    };
});
