# Fire OS — Service Order Management SaaS

## ▶ Demonstração em Vídeo

https://github.com/user-attachments/assets/e92169b7-23c2-4fe3-bc6a-10abf8c70550

### *"Engenharia focada na eficiência: Eliminando a burocracia na gestão de Serviços de Informática."*

<p align="center">
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" /></a>
  <a href="https://reactjs.org/"><img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black" /></a>
  <a href="https://reactnative.dev/"><img src="https://img.shields.io/badge/React_Native-61DAFB?style=for-the-badge&logo=react&logoColor=black" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" /></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" /></a>
  <a href="https://www.postgresql.org/"><img src="https://img.shields.io/badge/PostgreSQL-336791?style=for-the-badge&logo=postgresql&logoColor=white" /></a>
  <a href="https://www.prisma.io/"><img src="https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white" /></a>
  <a href="https://expo.dev/"><img src="https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white" /></a>
  <a href="https://redis.io/"><img src="https://img.shields.io/badge/Redis_%2B_BullMQ-DC382D?style=for-the-badge&logo=redis&logoColor=white" /></a>
  <a href="https://aws.amazon.com/s3/"><img src="https://img.shields.io/badge/AWS_S3-569A31?style=for-the-badge&logo=amazons3&logoColor=white" /></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Status-Projeto_Pessoal-4E3182?style=for-the-badge" />
  <img src="https://img.shields.io/badge/OS_Processadas-47-success?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Uso_Real-2_meses-blue?style=for-the-badge" />
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge" />
</p>

---
## 🎯 O Problema Real

Empresas de TI terceirizadas que atendem prefeituras, escolas e postos de saúde costumam depender de sistemas legados onde o técnico de campo precisa navegar por **5 a 6 telas diferentes** para registrar uma única ordem de serviço — gastando mais tempo no software do que no hardware.

**O Fire OS resolve isso.** Identifiquei esse problema atuando como técnico de helpdesk N2 e construí, solo, um sistema que unifica todo o fluxo em **2 telas**: app mobile para o técnico em campo e painel web estratégico para o gestor.

---

## 📈 Validação em Uso Real

O sistema foi implantado em ambiente real de trabalho para validação, processando ordens de serviço de equipes técnicas atendendo instituições públicas.

| Métrica | Antes (Sistema Legado) | Depois (Fire OS) | Ganho |
|---|---|---|---|
| Telas por OS | 5–6 telas | **2 telas** | **−66% complexidade** |
| Esforço de input | 100% manual/fragmentado | Fluxo otimizado | **−83% esforço** |
| Mobilidade | Zero | App nativo iOS/Android | **100% field-ready** |

- **47 ordens de serviço** processadas em **2 meses de uso real**
- **44 OS concluídas com sucesso** através do fluxo otimizado
- Validação direta com técnicos de campo e gestores em ambiente de trabalho real

---

## 🏗️ Arquitetura do Sistema

O Fire OS opera como um **monorepo com 3 camadas integradas**:

```mermaid
graph TB
  subgraph Web["🌐 Web Dashboard — Next.js 16 (App Router)"]
    FE["Painel Administrativo<br/>SSR + Client Components + Tailwind CSS"]
  end

  subgraph Mobile["📱 App Mobile — React Native + Expo"]
    APP["Interface do Técnico<br/>Timer · Geolocalização · Assinatura Digital"]
  end

  subgraph Backend["⚙️ Backend — Node.js + Express"]
    API["REST API<br/>JWT Auth · RBAC/CASL · Zod"]
    DB[("PostgreSQL<br/>Prisma ORM")]
    REDIS[("Redis<br/>Cache-aside + Fila BullMQ")]
    WORKER["Worker de upload<br/>(processo separado)"]
  end

  subgraph External["☁️ Serviços Externos"]
    S3["AWS S3 — bucket privado<br/>(fotos e assinaturas novas)"]
    CDN["Cloudinary<br/>(só arquivos legados)"]
    MAPS["Google Maps / Waze<br/>(Navegação do Técnico)"]
    AI["Groq (LLM)<br/>via Vercel AI SDK"]
  end

  FE  -->|"HTTPS / JSON"| API
  APP -->|"HTTPS / JSON"| API
  API --> DB
  API -->|"cache-aside (totais, listas)"| REDIS
  API -->|"POST /foto → job na fila"| REDIS
  REDIS -->|"fila upload-imagem"| WORKER
  WORKER -->|"PutObject (3 tentativas)"| S3
  WORKER -->|"grava FotoOrdemServico"| DB
  API -->|"assinatura: PutObject · leitura: URL pré-assinada · DeleteObject"| S3
  API -->|"delete de foto legada"| CDN
  FE -.->|"GET URL pré-assinada"| S3
  APP -.->|"GET URL pré-assinada"| S3
  API -->|"/ai/chat"| AI
  APP -->|"Deep Link"| MAPS
```

*Diagrama completo (camadas internas do backend, sequence diagrams de request/cache, e o "antes vs. depois" de cada pilar) em [`Backend/estudos-pleno/fire-os/ARQUITETURA-ANTES-DEPOIS.md`](Backend/estudos-pleno/fire-os/ARQUITETURA-ANTES-DEPOIS.md).*

### Fluxo de uma requisição no backend

```
Cliente ──► express.json / cors / fileUpload
        ──► publicRouter   (/users, /session, listas de referência)
        ──► privateRouter
              isAuthenticated   JWT Bearer → req.user_id, user_role, user_tecnico_id   (401)
              can([...])        RBAC por role                                         (403)
              validate(schema)  Zod em body / params / query                          (422)
              authorizeOwnership CASL — TECNICO só edita o que é dele                 (404 / 403)
              Controller → Service → Repository → Prisma → PostgreSQL
        ──► errorHandler  Zod 422 · AppError · Prisma P2002 409 / P2025 404 / P2003 400 · 500
```

Upload de fotos é assíncrono: `POST /foto` coloca um job na fila BullMQ e responde `202` na hora. O worker (`npm run worker`) envia a foto ao AWS S3 (`ordens/<ordemId>/fotos/<uuid>.<ext>`) e grava o registro no Postgres, com 3 tentativas e backoff exponencial. Painel da fila: `npm run queue:dashboard` (Bull Board).

Armazenamento de arquivos (`src/storage/`): fotos e assinaturas **novas** vão para um bucket S3 **privado**; o banco guarda a chave do objeto (`storageKey`, `bannerassinaturaKey`, `assinaturaDigitalKey`) e um marcador `s3://bucket/key` na coluna de URL. Nas respostas da API, quem tem chave recebe uma URL pré-assinada (válida por 1h) no mesmo campo de sempre (`url`, `bannerassinatura`, `assinatura`), então Web e App não mudam. Arquivos **antigos** continuam no Cloudinary: a URL completa fica no banco e é devolvida intacta, e apagar uma foto antiga ainda usa `cloudinary.uploader.destroy` (fotos novas usam `DeleteObject`). O bucket precisa de uma regra CORS liberando `GET` para a origem do Web Dashboard: o download do PDF em `/os-digital` carrega as imagens com `crossOrigin="anonymous"` (html2canvas). `<img>` comum e o App não precisam de CORS.

---

## 📁 Estrutura do Projeto

```
fire-os/                              # Monorepo
│
├── Frontend/                         # Next.js 16 — Painel Administrativo Web
│   └── src/
│       ├── app/
│       │   ├── dashboard/            # Rotas protegidas do painel
│       │   │   ├── tickets/          # Lista de OS + filtros + relatório Excel
│       │   │   ├── ticketscount/     # Calendário técnico (componente próprio)
│       │   │   ├── controles/        # Assistência técnica, laboratório, laudos
│       │   │   ├── compras/          # Solicitações de compra
│       │   │   ├── usuarios/         # Gestão de usuários e técnicos
│       │   │   └── formulariosadd/   # Criação de OS e tickets
│       │   ├── components/           # Modais, cards, calendar, sidebar
│       │   └── AreadeUsuario/        # Portal do técnico (formulário de ticket)
│       ├── lib/                      # Tipagens TypeScript, helpers, exportação Excel
│       ├── provider/                 # Context providers (GlobalModal, Compras)
│       └── services/                 # Instância Axios configurada
│
├── Backend/                          # Node.js + Express — API REST
│   ├── prisma/
│   │   ├── schema.prisma             # Modelo de dados completo
│   │   └── migrations/               # Histórico de migrações do banco
│   └── src/
│       ├── controllers/
│       │   ├── controles_forms/      # CRUD de OS, compras, lab, laudos...
│       │   ├── status_categorias/    # Listas de status, tipos, clientes...
│       │   └── user/                 # Auth e gestão de usuários
│       ├── services/                 # Regras de negócio (List, Create, Update...)
│       ├── repositories/             # Acesso ao Prisma (injetável, testável com fake)
│       ├── schemas/                  # Schemas Zod de entrada
│       ├── Middleware/               # JWT, RBAC (can), CASL (ownership), validate, errorHandler
│       ├── permissions/              # Regras CASL por role
│       ├── queue/                    # Fila BullMQ, worker de upload, Bull Board
│       ├── api/ai/                   # Assistente de IA (Groq)
│       └── routes.ts                 # Router público + router privado
│
└── FireOS-App/                      # React Native + Expo — App do Técnico
    └── src/
        ├── pages/
        │   ├── Dashboard/            # Lista de OS atribuídas ao técnico
        │   ├── Signin/               # Autenticação com validação de campos
        │   └── ListOrdemdeServicoInterna/
        ├── components/               # Modais de OS, formulários de atendimento
        ├── contexts/                 # Estado global (auth, OS ativa)
        └── services/                 # Chamadas à API com Axios
```

---

## ✨ Funcionalidades

### 💻 Web Dashboard (Next.js)
- Dashboard de OS com status: Aberta, Em Deslocamento, Em Andamento, Pausada, Concluída
- Calendário técnico próprio com drag-and-drop para reagendamento (grava `agendadoEm`)
- Popup de overflow de eventos por dia (estilo Google Calendar)
- Relatório de OS em Excel (.xlsx) com filtros por período, tarefa, status, tipo, cliente e instituição
- Gestão de clientes, unidades, técnicos e usuários
- Controle de patrimônio: assistência técnica, laboratório, laudos, estabilizadores
- Documentação técnica com assinatura digital
- Autenticação JWT com token em cookie de sessão, validado no `middleware.ts` do Next.js

### 📱 Mobile App (React Native + Expo)
- Filtro automático por técnico atribuído (segurança de dados)
- Timer de OS: Iniciar → Pausar → Retomar → Concluir com cálculo de duração real
- Geolocalização com deep link para Waze e Google Maps
- Upload de fotos via `expo-image-picker` + API → AWS S3 (com prevenção de duplicatas)
- Assinatura digital integrada (`react-native-signature-canvas`)
- Loading overlay e validação de campos no login
- Atualização ao vivo do modal após edição

### ⚙️ Backend (Node.js + Express)
- API REST com mais de 110 endpoints em `routes.ts`, separados em router público e privado (`isAuthenticated` aplicado uma vez para todo o router privado)
- Autenticação JWT com middleware de proteção por rota
- Autorização por role (RBAC) e por dono do recurso (CASL) nas rotas sensíveis — só `ADMIN` remove entidades críticas, técnico só edita a própria ordem de serviço
- Validação de entrada com Zod (30 schemas, aplicados nas rotas de escrita) e middleware global de tratamento de erro — erro de input vira 422 com a lista de campos, erros do Prisma viram o status HTTP certo automaticamente
- Camada de Repository com injeção de dependência (14 repositórios) — Service não fala direto com o Prisma, fica testável com um repository fake
- Cache-aside com Redis (totais de status, lista de técnicos) com TTL calibrado por tipo de dado e fallback automático se o Redis cair, sem derrubar a rota
- Fila assíncrona (BullMQ + Redis) no upload de fotos da OS — a API responde `202` na hora e um worker separado envia ao AWS S3, com retry e backoff exponencial
- Assistente de IA (`POST /ai/chat`, rota privada) com Groq via Vercel AI SDK
- Criptografia de senhas com bcrypt
- ORM Prisma com PostgreSQL — migrações versionadas
- Exportação de relatórios via ExcelJS com estilização de planilha
- Cache-Control headers para garantir dados frescos nessa exportação (evita 304)
- Suporte a upload multipart (imagens de OS)

---

## 🛠 Stack Tecnológica

| Camada | Tecnologias |
|---|---|
| **Frontend Web** | Next.js 16, React, TypeScript, Tailwind CSS, react-select, SheetJS (xlsx) |
| **Mobile** | React Native, Expo, Context API, AsyncStorage, Axios |
| **Backend** | Node.js, Express, TypeScript, JWT, bcrypt, Zod, CASL |
| **Banco de Dados** | PostgreSQL, Prisma ORM |
| **Cache & Filas** | Redis (cache-aside), BullMQ + Bull Board (upload de fotos) |
| **Armazenamento** | AWS S3 (bucket privado + URLs pré-assinadas) para imagens novas; Cloudinary só para arquivos legados |
| **IA** | Vercel AI SDK + Groq |
| **Testes & CI** | Vitest (backend, 279 testes unitários, ~39% de cobertura), Testcontainers (integração/E2E com Postgres real), GitHub Actions |
| **Infraestrutura** | Docker + Docker Compose (Postgres, Redis, API) |
| **Deploy Mobile** | Expo EAS Build + EAS Update |

---

## 🚀 Como Rodar Localmente

### Pré-requisitos
- Node.js 18+
- PostgreSQL 14+
- npm ou yarn
- Expo CLI (`npm install -g expo-cli`)

### 1. Backend

```bash
cd Backend
npm install

# Configure as variáveis de ambiente
cp .env.example .env
# Edite o .env com as variáveis da tabela abaixo

# Rode as migrações do banco
npx prisma migrate dev

# Inicie o servidor (porta 3334)
npm run dev

# Em outro terminal: worker da fila de upload de fotos
npm run worker
```

### 2. Frontend Web

```bash
cd Frontend
npm install

# Configure as variáveis de ambiente
cp .env.example .env.local
# Edite NEXT_PUBLIC_API_URL com a URL do seu backend (local: http://localhost:3334)

npm run dev
# Acesse: http://localhost:3000
```

### 3. App Mobile

```bash
cd FireOS-App
npm install

# Defina EXPO_PUBLIC_API_URL (URL da API) num .env ou no perfil do eas.json
# Inicie o Expo
npx expo start
```

### Variáveis de Ambiente necessárias

| Variável | Onde | Descrição |
|---|---|---|
| `DATABASE_URL` | Backend | String de conexão PostgreSQL |
| `JWT_SECREATE` | Backend | Chave secreta para tokens JWT (o código lê esse nome, com essa grafia) |
| `AWS_REGION` | Backend | Região do bucket S3, ex.: `us-east-2` (padrão no código: `sa-east-1`) |
| `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY` | Backend | Credenciais IAM com `s3:PutObject`, `s3:GetObject` e `s3:DeleteObject` no bucket |
| `S3_BUCKET` | Backend | Nome do bucket privado das fotos e assinaturas novas |
| `CLOUDINARY_NAME` / `CLOUDINARY_KEY` / `CLOUDINARY_SECRET` | Backend | **Legado:** só para apagar fotos antigas que ainda estão no Cloudinary |
| `REDIS_URL` | Backend | Conexão Redis (cache e fila BullMQ) |
| `GROQ_API_KEY` | Backend | Chave da API Groq (assistente de IA) |
| `NEXT_PUBLIC_API_URL` | Frontend | URL base da API |

---

## 🏁 Contexto de Desenvolvimento

Desenvolvido solo, **fora do horário de trabalho**, paralelamente à atuação como técnico de helpdesk N2. Identifiquei o problema observando o dia a dia de campo, construí a solução do zero, e validei cada feature diretamente com técnicos e gestores em ambiente real de trabalho.

O protótipo funcional foi apresentado com 3 módulos-chave e teve uso real validado — processando **47 ordens de serviço em 2 meses**, com **44 concluídas com sucesso**. Essa entrega comprovou a robustez da solução e resultou em **promoção a Desenvolvedor Fullstack antes de completar 1 ano na empresa**.

Hoje mantenho este projeto como portfólio autoral e continuo evoluindo a arquitetura e as funcionalidades de forma independente.

---

## 🔜 Próximos Passos (Roadmap Técnico - Rumo ao Nível Pleno)

- [x] **Autorização (RBAC):** controle de acesso por role (ADMIN/TECNICO/USER) nas rotas críticas da API, e por dono do recurso (CASL) na Ordem de Serviço, Assistência Técnica, Laudo Técnico e Documentação Técnica — técnico só edita o que está atribuído a ele
- [x] **Infraestrutura:** Dockerização completa — PostgreSQL e Redis já rodavam isolados via Docker Compose; adicionado `Dockerfile` multi-stage pra containerizar a própria API (`docker compose up --build` sobe banco, cache e API juntos)
- [x] **Arquitetura (System Design):** Mapa completo de arquitetura com diagramas (mermaid) — camadas do backend antes/depois, sequence diagrams de request e de cache, e resposta de escala ("o que quebraria com 1000 técnicos") em [`Backend/estudos-pleno/fire-os/ARQUITETURA-ANTES-DEPOIS.md`](Backend/estudos-pleno/fire-os/ARQUITETURA-ANTES-DEPOIS.md)
- [x] **Validação & Segurança:** Validação de schema com Zod nas rotas de escrita e middleware global de tratamento de erro, padronizando toda resposta de erro da API
- [x] **Testes automatizados (Backend):** 279 testes unitários com **Vitest** — RBAC/CASL, validação Zod, tratamento de erro global, Repository pattern (com repository fake), cache-aside (miss/hit/fallback), fila de upload, storage S3 (upload, URL pré-assinada, legado Cloudinary) — `coverage` com piso mínimo de 30% (hoje ~39%)
- [x] **Testes de integração (Backend):** Postgres real via **Testcontainers** (`npm run test:integration`), incluindo E2E de autenticação
- [x] **Armazenamento em nuvem (AWS S3):** fotos e assinaturas novas migradas do Cloudinary para um bucket S3 privado, com URLs pré-assinadas e um `StorageService` único (trocar de provedor fica num lugar só); arquivos antigos seguem no Cloudinary, sem migração de dados
- [ ] **E2E no Frontend:** Playwright ainda não configurado
- [x] **Fila assíncrona:** upload de fotos da OS via BullMQ + worker separado, com retry/backoff e painel Bull Board
- [x] **Automação (CI/CD):** GitHub Actions (`test.yml`) roda `tsc --noEmit`, lint, a suíte unitária (com coverage) e os testes de integração em steps separados a cada push/PR pra `main`
- [ ] **Features Avançadas:** Notificações push no app mobile (Expo Notifications) e transcrição de áudio para documentação técnica (Expo Speech)

---

## 📄 Licença

MIT © [Pablo Cruz](https://github.com/pablo-cruzbr)

---

<p align="center">
  <strong>GO GLOBAL OR NOTHING</strong>
</p>
