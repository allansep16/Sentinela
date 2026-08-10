# Sentinela — Verificador de Força de Senha

Ferramenta client-side (sem backend) para medir a força de uma senha e verificar
se ela já apareceu em vazamentos conhecidos, usando o modelo k-anonymity da API
pública Have I Been Pwned — a senha real nunca sai do navegador, só os 5 primeiros
caracteres do hash SHA-1.

## Funcionalidades
- Medidor de força em tempo real (entropia, padrões comuns, sequências de teclado)
- Verificação de vazamento via Have I Been Pwned (k-anonymity, sem enviar a senha)
- Gerador de senhas fortes customizável (comprimento, maiúsculas, números, símbolos)

## Stack
React + Vite. Sem backend, sem banco de dados. Consome a API pública
`api.pwnedpasswords.com` diretamente do navegador.

## Rodar localmente
```
npm install
npm run dev
```
