import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            "@app": path.resolve(__dirname, "./src/app"),
            "@pages": path.resolve(__dirname, "./src/pages"),
            "@components": path.resolve(__dirname, "./src/components"),
            "@layout": path.resolve(__dirname, "./src/components/layout"),
            "@sidebar": path.resolve(__dirname, "./src/components/sidebar"),
            "@chat": path.resolve(__dirname, "./src/components/chat"),
            "@common": path.resolve(__dirname, "./src/components/common"),
            "@hooks": path.resolve(__dirname, "./src/hooks"),
            "@stores": path.resolve(__dirname, "./src/stores"),
            "@services": path.resolve(__dirname, "./src/services"),
            "@types": path.resolve(__dirname, "./src/types"),
            "@utils": path.resolve(__dirname, "./src/utils"),
            "@assets": path.resolve(__dirname, "./src/assets"),
        },
    },
})
