  //   import { defineConfig } from 'vite'
  //   import react from '@vitejs/plugin-react'
  //   import { UserConfig } from 'vitest/config'; 

  //   export default defineConfig({
  //     plugins: [react()],
  //     base: '/lab1-react-vite-gh-pages', // Из Лабораторной работы 1
  //     test: { // Конфигурация для Vitest
  //       globals: true, // Позволяет использовать глобальные переменные (test, expect и т.д.) без явного импорта
  //       environment: 'jsdom', // Использует JSDOM для эмуляции браузерного окружения
  //       setupFiles: './src/setupTests.ts', // Файл для глобальных настроек тестов
  //       css: true, // Включает обработку CSS в тестах (если ваши компоненты зависят от стилей)
  //     } as UserConfig, // Явно указываем тип для корректной работы с Vitest
  //   });
  // }}

// Импорт defineConfig из vitest/config — это решает все проблемы с типами!
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],

  // Для деплоя на GitHub Pages (имя твоего репозитория)
  base: '/lab1-react-vite-gh-pages',

  // Конфигурация Vitest — теперь TypeScript полностью доволен
  test: {
    globals: true,  // Глобальные test, expect, describe без импортов
    environment: 'jsdom',  // Эмуляция браузера для React-тестов
    setupFiles: './src/setupTests.ts',  // Глобальные настройки (jest-dom и т.д.)
    css: true,  // Поддержка CSS в тестах

    // Дополнительные полезные опции (рекомендуется)
    clearMocks: true,  // Очищать моки после каждого теста
    restoreMocks: true,  // Восстанавливать моки

    // Покрытие кода (опционально, но круто для лабораторной)
    coverage: {
      provider: 'v8',  // Быстрый провайдер (или 'istanbul')
      reporter: ['text', 'html'],  // Форматы отчётов
      reportsDirectory: './coverage',  // Папка для отчётов
      exclude: ['node_modules/', 'src/setupTests.ts'],  // Исключения
    },
  },
});