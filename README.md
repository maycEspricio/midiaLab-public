# MídiaLab — Plataforma de Jogos Práticos de Multimídia e Desenvolvimento

O **MídiaLab** é uma plataforma web educacional desenvolvida para os cursos técnicos em **Multimídia** e **Desenvolvimento de Sistemas**, reunindo jogos interativos práticos para uso em sala de aula, laboratório e estudo orientado.

A aplicação combina **controle de liberação por turma e janela de horário**, **rodadas sorteadas dinamicamente a cada partida**, **economia interna de créditos (`$`)** com loja de personalização de avatar e **painel administrativo** organizado por **Curso** e **Componente Curricular**.



## Documentação (Páginas HTML)

- **[Documentação do Usuário (Aluno / Participante)](https://maycespricio.github.io/midiaLab-public/docs/usuario.html)** — Guia passo a passo de acesso, login (incluindo verificação em duas etapas), como funcionam as turmas e janelas de liberação, sistema de créditos (`$`), personalização de avatar e loja.
- **[Documentação do Desenvolvedor](https://maycespricio.github.io/midiaLab-public/docs/desenvolvedor.html)** — Arquitetura em camadas, stack técnica, estrutura de pastas, modelagem de banco (Prisma/PostgreSQL), rotas de API, autenticação/2FA, organização por Componente Curricular e variáveis de ambiente.


## Para que Serve a Aplicação

1. **Prática orientada em sala de aula:** o docente define exatamente **quais jogos** estão liberados para **cada turma** e em **qual janela de data/horário**, evitando que atividades futuras sejam acessadas antes da aula.
2. **Aprendizado ativo para Multimídia e Desenvolvimento de Sistemas:** reúne jogos práticos voltados às competências técnicas desses cursos, com rodadas sorteadas dinamicamente e feedback imediato ao aluno.
3. **Engajamento gamificado:** o desempenho nas partidas gera créditos (`$`) ponderados pela dificuldade da atividade, permitindo personalizar o avatar e adquirir itens na loja.
4. **Escalabilidade curricular:** os jogos são agrupados por **Curso** e **Componente Curricular** no painel administrativo, permitindo expandir a plataforma para novas disciplinas de forma organizada.



## Arquitetura da Aplicação

O MídiaLab utiliza uma arquitetura **full-stack monolítica moderna** baseada em **Next.js 15 (App Router)**, separando apresentação, regras de domínio, APIs autenticadas e persistência relacional.

```mermaid
flowchart TB
  subgraph Client["Camada de Apresentação (Browser — React 19 + Tailwind CSS 4)"]
    Hub["Hub de Jogos (/)"]
    Games["Módulo de Jogos Interativos (privado)"]
    Profile["Perfil, Avatar & Loja (/perfil)"]
    Admin["Painel Administrativo (/admin)"]
    Login["Autenticação & 2FA (/login)"]
  end

  subgraph Server["Camada de Aplicação (Next.js 15 App Router — Route Handlers)"]
    AuthAPI["Auth & 2FA (/api/auth/*)"]
    SchedulesAPI["Agendamentos (/api/schedules & /api/admin/schedules)"]
    ProfileAPI["Perfil & Pontuação (/api/profile/*)"]
    ShopAPI["Loja (/api/shop)"]
    AdminAPI["Turmas & Usuários (/api/admin/classes, /users)"]
  end

  subgraph Data["Persistência & Serviços Externos"]
    Prisma["Prisma ORM 6"]
    PG[("PostgreSQL")]
    SMTP["SMTP / Nodemailer (Códigos 2FA)"]
    OAuth["Google OAuth (Opcional)"]
  end

  Client --> Server
  AuthAPI --> Prisma
  AuthAPI --> SMTP
  AuthAPI --> OAuth
  SchedulesAPI --> Prisma
  ProfileAPI --> Prisma
  ShopAPI --> Prisma
  AdminAPI --> Prisma
  Prisma --> PG
```

### Stack Tecnológica

- **Frontend:** Next.js `15.x` (App Router), React `19`, TypeScript `5.7`, Tailwind CSS `4`, Heroicons.
- **Backend / APIs:** Next.js Route Handlers (`src/app/api/*`) com validação de sessão e controle de papel (`USER` / `ADMIN`).
- **Autenticação:** NextAuth `v5` (Auth.js) com suporte a credenciais (`bcryptjs`), Google OAuth e verificação em duas etapas (2FA) via e-mail (`nodemailer`).
- **Banco de Dados:** PostgreSQL gerenciado via Prisma ORM (`ClassGroup`, `User`, `Account`, `TwoFactorToken`, `GameSchedule`, `Exercise`, `GameSession`, `ShopPurchase`).
- **Segurança:** Cabeçalhos HTTP endurecidos (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` e `HSTS` em produção) e controle de acesso por papel (`USER` / `ADMIN`) com 2FA.

### Estrutura Lógica do Projeto

```text
midialab/
├── prisma/                  # Schema relacional PostgreSQL
├── src/
│   ├── app/                 # Páginas (/, /login, /perfil, /admin, error/not-found) e Route Handlers (controllers)
│   ├── models/              # Entidades POO e regras de domínio
│   ├── repositories/        # Acesso a dados via Prisma ORM
│   ├── schemas/             # Validação de entrada com Zod
│   ├── middlewares/         # Autenticação, RBAC, validação e renderização de erros 400/500
│   ├── errors/              # Hierarquia POO de erros HTTP e componente ErrorBoundaryView
│   ├── services/            # Clientes HTTP tipados para o front-end
│   ├── hooks/               # Hooks React reutilizáveis para o front-end
│   ├── types/               # Contratos TypeScript e DTOs compartilhados
│   ├── components/          # Hub, Navbar, autenticação, perfil/avatar e AdminDashboard
│   ├── lib/                 # Prisma client, loja, avatar, senha e mailer 2FA
│   └── utils/               # Utilitários de cor, avaliação de janelas de agendamento e storage
├── docs/                    # Documentações HTML (usuário e dev)
└── .github/                 # Workflows de CI/CD
```