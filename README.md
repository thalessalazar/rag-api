# RAG API

Este projeto é uma API backend construída com **Node.js**, **Express** e **TypeScript**, projetada para implementar um sistema de RAG (Retrieval Augmented Generation). Ele utiliza **Qdrant** como vector store e **LangChain** para orquestração de LLMs.

## 🚀 Tecnologias

- **Node.js** (v22) & **TypeScript**
- **Express.js** - Framework web
- **Qdrant** - Vector Database
- **LangChain** - Framework para LLMs
- **Multer** - Upload de arquivos
- **PDF Parse** - Processamento de PDFs
- **Zod** - Validação de dados
- **Docker** & **Docker Compose** - Containerização

## 📋 Pré-requisitos

Certifique-se de ter instalado em sua máquina:

- [Node.js](https://nodejs.org/) (recomendado v22+)
- [Docker](https://www.docker.com/) e Docker Compose

## 🛠️ Instalação e Configuração

### 1. Clone o repositório

```bash
git clone <url-do-repositorio>
cd rag-api
```

### 2. Configuração de Variáveis de Ambiente

Copie o arquivo de exemplo e configure suas variáveis:

```bash
cp .env.example .env
```

### 3. Executando com Docker (Recomendado)

O projeto inclui um `docker-compose.yml` para subir a API e o banco de dados Qdrant.

```bash
docker compose up -d
```

A API estará disponível em `http://localhost:3000`.
O dashboard do Qdrant estará disponível em `http://localhost:6333/dashboard`.

### 4. Executando Localmente

Se preferir rodar fora do Docker:

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Suba o Qdrant (necessário para o armazenamento vetorial):

   ```bash
   docker compose up -d qdrant
   ```

3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

## 📡 Endpoints

### Health Check

- **GET** `/` - Verifica se a API está online.

## 📁 Estrutura do Projeto

```
rag-api/
├── data/               # Persistência de dados do Qdrant
├── src/
│   └── index.ts        # Ponto de entrada da aplicação
├── docker-compose.yml  # Orquestração de containers
├── Dockerfile          # Definição da imagem Docker
├── package.json        # Dependências e scripts
└── tsconfig.json       # Configuração do TypeScript
```

## 📝 Scripts Disponíveis

- `npm run dev`: Inicia o servidor em modo de desenvolvimento com hot-reload.
