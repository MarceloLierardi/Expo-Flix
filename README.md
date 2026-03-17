🎬 EXPO-FLIX
Este projeto é uma aplicação de catálogo de filmes desenvolvida com React Native e Expo, utilizando a estrutura de roteamento Expo Router.

🚀 Tecnologias Utilizadas
Expo (SDK 50+)

React Native

Expo Router (File-based routing)

TypeScript

🛠️ Passo a Passo da Instalação
Siga as instruções abaixo para configurar o ambiente e rodar o projeto do zero:

1. Inicializar o Projeto
O projeto foi criado utilizando o template em branco com suporte a TypeScript:

Bash
npx create-expo-app@latest --template blank-typescript

2. Configurar o Expo Router
Para instalar as dependências necessárias do roteamento nativo, execute:

Bash
npx expo install expo-router react-native-safe-area-context react-native-screens expo-linking expo-constants expo-status-bar

3. Configurar o Babel
É necessário instalar o preset do Babel para que o Expo funcione corretamente com as novas funcionalidades:

Bash
npm install babel-preset-expo --save-dev
Nota: Certifique-se de que o seu arquivo babel.config.js contém o plugin expo-router/babel.

4. Instalar Ícones (Opcional, mas recomendado)
Para utilizar ícones nativos nas abas e botões:

Bash
npx expo install @expo/vector-icons

📂 Estrutura de Pastas
A estrutura principal do projeto está organizada em src/:

app/: Contém as rotas e layouts da aplicação.

tabs/: Configuração da navegação por abas (Dashboard, Perfil).

components/: Componentes reutilizáveis como movieCard e inputComponent.

services/: Integração com APIs e serviços de dados.

types/: Definições de interfaces TypeScript.
