import eslint from '@eslint/js'
import tseslint from 'typescript-eslint'

export default tseslint.config(
    // Configurações recomendadas pelo ESLint e TypeScript-ESLint
    eslint.configs.recommended,
    ...tseslint.configs.recommended,

    // Configuração personalizada para as suas regras
    {
        rules: {
            // REGRA 1: Forçar o uso de aspas simples
            'quotes': ['error', 'single'],

            // REGRA 2: Proibir o uso de ponto e vírgula
            'semi': ['error', 'never'],

            // --- REGRAS BÔNUS PARA UM CÓDIGO MAIS LIMPO ---
            'no-trailing-spaces': 'error',
            'comma-dangle': ['error', 'always-multiline'],
        },
    },
)