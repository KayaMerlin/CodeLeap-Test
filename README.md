# CodeLeap Test

Projeto simples em React para o teste da CodeLeap. A ideia é ter um CRUD de posts usando a API pública (`https://dev.codeleap.co.uk/careers/`).

## Tecnologias

- React + TypeScript (Vite)
- Styled-components
- Axios

## O que a aplicação faz

- Tela inicial com um modal de **login** pedindo o username.
- Salvo o username no `localStorage` para manter a sessão.
- Tela principal com:
  - formulário para criar um post (título e conteúdo);
  - listagem dos posts vindos da API;
  - opção de **editar** e **deletar** só os posts do usuário logado;
  - botão de **logout** no header;
  - layout com alguns ajustes para funcionar bem em telas menores.

## Como rodar

1. Instalar dependências:
   ```bash
   npm install
   ```

2. Rodar o projeto:
   ```bash
   npm run dev
   ```

3. Abrir o endereço que o Vite mostrar no terminal (normalmente `http://localhost:5173`).

## Build

```bash
npm run build
```

Gera a pasta `dist/` que pode ser usada para fazer o deploy (Vercel, Netlify, etc.).
