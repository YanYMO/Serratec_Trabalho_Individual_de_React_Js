# 🔍 Investigação: O Crime — Login Page Clone

Trabalho individual do programa **Residência em TIC/Software – Serratec**, desenvolvido com **React + Vite**.

## 📌 Sobre o projeto

Clone da página de login do **LinkedIn**, reproduzindo fielmente o layout e os elementos da tela original, com gerenciamento de estado via `useState` e efeito colateral via `useEffect`.

![Screenshot da aplicação](./src/assets/Captura%20de%20tela%20P1.png)

## 🛠️ Tecnologias utilizadas

- [React 19](https://react.dev/)
- [Vite 8](https://vitejs.dev/)
- CSS Modules (`styles.module.css`)
- ESLint

## ✅ Requisitos implementados

- `useState` para controle dos campos de e-mail e senha
- `useEffect` disparado ao clicar no botão "Entrar", verificando os valores de login e senha
- Estilização com `styles.module.css` (CSS Modules)
- Componentes reutilizáveis: `Header` e `Footer`
- Imagem de referência da página clonada incluída no repositório

## 📁 Estrutura do projeto

```
P1/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   ├── apple.svg
│   │   ├── google.svg
│   │   ├── windows.svg
│   │   ├── eye_icon.svg
│   │   ├── logo.svg
│   │   ├── Yan Martins de Oliveira.jpeg
│   │   └── Captura de tela P1.png   ← imagem da página clonada
│   ├── components/
│   │   ├── Header/
│   │   │   ├── index.jsx
│   │   │   └── styles.module.css
│   │   └── Footer/
│   │       ├── index.jsx
│   │       └── styles.module.css
│   ├── App.jsx
│   ├── App.module.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── package.json
└── .gitignore
```

## 🚀 Como executar

**Pré-requisitos:** Node.js instalado

```bash
# Clone o repositório
git clone https://github.com/YanYMO/Serratec_Trabalho_Individual_de_React_Js.git

# Acesse a pasta do projeto
cd Serratec_Trabalho_Individual_de_React_Js/P1

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

Acesse em: `http://localhost:5173`

## 👤 Autor

**Yan Martins de Oliveira**  
Residência em TIC/Software – Serratec  
GitHub: [@YanYMO](https://github.com/YanYMO)
