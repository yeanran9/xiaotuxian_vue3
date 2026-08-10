import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import prettierConfig from '@vue/eslint-config-prettier'

export default [
  // 新增这一项（放在最前面）
  {
    ignores: ['node_modules', 'dist', '*.config.js'],
  },
  js.configs.recommended,
  ...pluginVue.configs['flat/essential'],
  prettierConfig,
  {
    files: ['**/*.vue', '**/*.js'],
    languageOptions: {
      globals: {
        // 浏览器环境变量，避免 window/document 报错
        window: 'readonly',
        document: 'readonly',
        console: 'readonly',
        module: 'readonly',
      },
    },
    rules: {
      // 你可以在这里加自己的规则，比如：
      'vue/multi-word-component-names': 'off', // 允许组件名是单个单词
    },
  },
]