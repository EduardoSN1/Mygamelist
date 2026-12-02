
# 🎮 GameList

### Sua biblioteca que NÃO É A STEAM.

O GameList é uma aplicação web desenvolvida em Angular que permite aos usuários organizar, acompanhar e gerenciar sua biblioteca pessoal de jogos, independentemente da plataforma utilizada.

Inspirado no MyAnimeList, o projeto busca proporcionar uma experiência intuitiva, moderna e personalizada para jogadores de PC e consoles.

---

## 📖 Sobre o projeto

O GameList foi desenvolvido como um projeto acadêmico do curso de Análise e Desenvolvimento de Sistemas (ADS), com o objetivo de aplicar conhecimentos de desenvolvimento web, componentização, gerenciamento de dados, integração com APIs e navegação entre páginas.

A aplicação permite pesquisar jogos reais, adicioná-los à biblioteca pessoal, acompanhar seu progresso e atribuir avaliações.

---

## 🚀 Funcionalidades

### Autenticação

- Cadastro de usuários.
- Login e logout.
- Gerenciamento de sessão.
- Proteção de rotas.

### Biblioteca de jogos

- Adicionar jogos à biblioteca.
- Visualizar jogos cadastrados.
- Editar informações dos jogos.
- Remover jogos da biblioteca.
- Definir plataformas.
- Atribuir avaliações de 0 a 10.
- Adicionar tags e observações.

### Status dos jogos

| Status | Descrição |
|---|---|
| 🟡 Quero jogar | Jogos que pretendo jogar futuramente. |
| 🟢 Jogando | Jogos que estou jogando atualmente. |
| 🔴 Finalizado | Jogos que já concluí. |
| 🟠 Abandonado | Jogos que deixei de jogar. |

### Pesquisa de jogos

- Integração com a API RAWG.
- Pesquisa de jogos pelo nome.
- Exibição de capas e informações dos jogos.
- Adição de jogos à biblioteca pessoal.

### Dashboard

- Total de jogos cadastrados.
- Quantidade de jogos por status.
- Média das avaliações.
- Jogos adicionados recentemente.

### Filtros e organização

- Pesquisa por nome.
- Filtro por status.
- Filtro por plataforma.
- Ordenação dos jogos.

---

## 🛠️ Tecnologias utilizadas

- Angular
- TypeScript
- HTML5
- CSS3
- Angular Router
- Angular HttpClient
- LocalStorage
- RAWG Video Games Database API
- Git e GitHub

---

## 🎨 Interface

O GameList possui uma identidade visual inspirada no universo gamer, utilizando tons de azul-escuro, preto e cores específicas para representar o status de cada jogo.

A interface foi desenvolvida buscando proporcionar:

- Facilidade de navegação.
- Organização visual.
- Tema escuro.
- Responsividade.
- Experiência intuitiva.

---

## 📂 Estrutura do projeto

```text
gamelist/
├── public/
├── src/
│   ├── app/
│   │   ├── componentes/
│   │   ├── guardas/
│   │   ├── modelos/
│   │   ├── paginas/
│   │   ├── servicos/
│   │   ├── app.config.ts
│   │   ├── app.routes.ts
│   │   └── app.ts
│   ├── environments/
│   │   └── environment.ts
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── angular.json
├── package.json
└── README.md
```

---

## ⚙️ Como executar o projeto

### Pré-requisitos

Antes de executar o projeto, é necessário possuir:

- Node.js
- NPM
- Git

### 1. Clonar o repositório

```bash
git clone https://github.com/EduardoSN1/gamelist.git
```

### 2. Acessar a pasta do projeto

```bash
cd gamelist
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Configurar a API RAWG

Acesse:

https://rawg.io/apidocs

Crie uma conta e obtenha sua chave de acesso à API.

Abra o arquivo:

```text
src/environments/environment.ts
```

Insira sua chave no campo correspondente.

Por motivos de segurança, a chave original não está disponível neste repositório.

### 5. Executar a aplicação

```bash
npx ng serve
```

### 6. Acessar o sistema

Abra o navegador e acesse:

http://localhost:4200

---

## 💾 Armazenamento de dados

O GameList utiliza o LocalStorage do navegador para armazenar os dados da aplicação.

Dessa forma, os jogos cadastrados e suas informações permanecem disponíveis mesmo após atualizar ou fechar a página, desde que os dados do navegador não sejam apagados.

A autenticação local possui finalidade demonstrativa e acadêmica, não sendo indicada para ambientes de produção.

---

## 🌐 API utilizada

O catálogo de jogos é fornecido pela RAWG Video Games Database API.

A API permite consultar informações de jogos de diferentes plataformas.

Os dados e imagens dos jogos são fornecidos pela RAWG.

Site oficial: https://rawg.io/

Documentação: https://rawg.io/apidocs

---

## 📌 Melhorias futuras

- Integração com banco de dados.
- Desenvolvimento de um backend.
- Autenticação segura de usuários.
- Sistema de amigos.
- Compartilhamento de bibliotecas.
- Perfil personalizado.
- Sistema de conquistas.
- Recomendações personalizadas de jogos.
- Integração com outras plataformas.
- Ranking de jogos.

---

## 🎓 Finalidade acadêmica

Este projeto foi desenvolvido para o curso de Análise e Desenvolvimento de Sistemas, com o objetivo de demonstrar a aplicação prática dos conhecimentos adquiridos durante a formação.

Entre os principais conceitos utilizados estão:

- Desenvolvimento de aplicações web.
- Componentização.
- Roteamento.
- Operações CRUD.
- Consumo de APIs REST.
- Formulários.
- Persistência de dados.
- Responsividade.
- Controle de versão.

---

## 👨‍💻 Desenvolvedor

**EduardoSN1**

GitHub: https://github.com/EduardoSN1

---

## 📊 Status do projeto

Versão acadêmica em desenvolvimento.

---

<p align="center">
  🎮 <strong>GameList</strong><br>
  Sua biblioteca que NÃO É A STEAM.
</p>
