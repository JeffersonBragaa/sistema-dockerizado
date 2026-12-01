# Mini Sistema de Gerenciamento de Produtos

## Introdução
Este projeto é um sistema Full Stack de gerenciamento de estoque e produtos. Desenvolvido para facilitar o controle de inventário de múltiplos usuários de forma independente, oferecendo um CRUD completo e seguro, com uma interface amigável e moderna.

## Como validar a baixa de estoque

A venda precisa atualizar o saldo quando há unidades disponíveis e preservá-lo quando o pedido é recusado. Cada cenário começa com um produto diferente, cadastrado com 5 unidades.

| Cenário | Resposta esperada da venda | Consulta posterior do produto |
|---|---|---|
| Vender 2 unidades | `200` e quantidade 3 | `200` e quantidade 3 |
| Tentar vender 6 unidades | `400` e mensagem `Estoque insuficiente` | `200` e quantidade 5 |

**Execução isolada em 01/12/2026.** Os dois cenários passaram ao chamar os controllers e o serviço de produtos do projeto com um adaptador SQLite em memória. A consulta após cada venda confirmou os saldos 3 e 5. Essa execução cobriu a regra de negócio e os códigos definidos nos controllers. A validação ponta a ponta com Express, autenticação e PostgreSQL está pendente.

### Repetir pela API com o Postman

1. Prepare uma instância local da API com PostgreSQL, as tabelas `usuarios` e `produtos` e uma conta de teste cadastrada.
2. Importe a [coleção de baixa de estoque](qa/baixa-de-estoque.postman_collection.json) no Postman.
3. Em um ambiente local do Postman, defina `email` e `senha` da conta de teste. A coleção usa `http://localhost:3000` como `baseUrl` por padrão.
4. Execute a coleção inteira, na ordem, pelo Collection Runner. Ela faz login, cadastra um produto por cenário, verifica a resposta da venda, consulta o saldo e remove o produto criado. O token e os IDs ficam disponíveis apenas durante a execução.

## Motivação
Este mini projeto surgiu inicialmente como um teste técnico para uma vaga de Desenvolvedor. O desafio consistia em desenvolver um CRUD utilizando Docker, PostgreSQL, Backend e Frontend.

Infelizmente o teste nunca chegou a ser avaliado. Mesmo assim, decidi continuar o projeto. Durante o desenvolvimento enfrentei momentos de desânimo, procrastinação e frustração, mas resolvi transformar aquele teste em uma oportunidade de aprendizado.

O resultado foi muito maior do que o escopo inicial. Além de concluir todo o CRUD, aprendi conceitos que inicialmente nem faziam parte do desafio, como Docker, integração entre Backend e PostgreSQL, autenticação JWT, organização em camadas, arquitetura de software, Angular moderno, Design System, interceptadores HTTP, Guards, Docker Compose, variáveis de ambiente e boas práticas de desenvolvimento.

Todo o backend foi desenvolvido praticamente do zero, entendendo cada etapa da construção da API. No frontend, além do desenvolvimento tradicional, utilizei uma abordagem moderna de desenvolvimento assistido por Inteligência Artificial, estruturando o projeto através de arquivos como AGENTS.md, PROJECT.md e TASKS.md para guiar a implementação passo a passo.

Esse projeto acabou se tornando muito maior do que um simples teste técnico. Foi uma jornada de aprendizado, evolução técnica e persistência. Tenho muito orgulho do resultado alcançado e principalmente de tudo o que aprendi durante esse processo.

## Funcionalidades
- Cadastro de usuários
- Login com JWT
- CRUD de produtos (Criar, Ler, Atualizar, Deletar)
- Venda de produtos (Baixa no estoque)
- CRUD multiusuário (Isolamento de dados por usuário)
- Filtros e ordenação (Mais recentes, Mais antigos, Maior preço, Menor preço)
- Proteção de rotas por autenticação (Guards e Interceptors)
- Ambiente de desenvolvimento 100% Dockerizado
- Design System customizado (CSS Vanilla moderno)
- Layout 100% responsivo

## Tecnologias

- **Backend**: Node.js, Express.js
- **Frontend**: Angular 17+ (Standalone Components, TypeScript)
- **Banco de Dados**: PostgreSQL
- **Infraestrutura**: Docker, Docker Compose
- **Autenticação**: JSON Web Tokens (JWT), bcrypt

## Arquitetura

```text
       [ Cliente / Navegador ]
                 ↓
    [ Angular Frontend (Porta 4200) ]
                 ↓
 (Requisições HTTP com Authorization Bearer)
                 ↓
  [ Express.js Backend (Porta 3000) ]
       (Controllers -> Services)
                 ↓
 (Conexão Pool via pg com validações)
                 ↓
  [ PostgreSQL Database (Porta 5432) ]
```

A arquitetura utiliza o padrão **Client-Server**. O Frontend (Angular) consome os dados expostos pela API REST (Node.js). Todo o acesso e manipulação do banco de dados é feito estritamente pelo backend, após verificação de autenticação e autorização via JWT.

## Estrutura do Projeto

```text
/
├── docker/
│   └── docker-compose.yml     # Orquestração dos containers (Postgres, Backend, Frontend)
├── front-produtos/            # Aplicação Angular (Frontend)
│   ├── src/app/
│   │   ├── core/              # Configurações centrais
│   │   ├── features/          # Componentes de páginas principais (Login, Produtos, etc)
│   │   ├── guards/            # Proteção de rotas do Angular
│   │   ├── interceptors/      # Tratamento global de requisições e erros (JWT, 401, 500)
│   │   ├── models/            # Interfaces TypeScript
│   │   ├── services/          # Serviços para comunicação com a API
│   │   └── shared/components/ # Componentes genéricos e reutilizáveis de UI
│   └── package.json           
└── node-crud/                 # API Node.js (Backend)
    ├── src/
    │   ├── controllers/       # Manipulação e formatação de Requisições/Respostas HTTP
    │   ├── middlewares/       # Tratamento global de Erros e Verificação JWT
    │   ├── routes/            # Definição dos Endpoints da API
    │   ├── services/          # Regras de Negócio e persistência (SQL)
    │   └── utils/             # Logger, Conexão do DB e Validadores
    └── package.json
```

## Como Executar

### Pré-requisitos
- Docker e Docker Compose instalados.
- Node.js (v18+) e NPM (Opcional, para execução local sem Docker).

### Usando Docker (Recomendado)
A forma mais simples de iniciar o projeto é através do Docker Compose, que subirá automaticamente o Banco de Dados, o Backend e o Frontend.

1. Navegue até a pasta `docker`:
```bash
cd docker
```

2. Suba a aplicação usando o docker-compose:
```bash
docker-compose up -d --build
```

3. Acesse a aplicação no navegador:
- **Frontend**: http://localhost:4200
- **Backend (API)**: http://localhost:3000

*Nota: O banco de dados executará e inicializará as tabelas automaticamente de acordo com as views.*

### Execução Manual
Caso prefira não usar o Docker para a aplicação principal, você pode subir apenas o banco de dados via Docker e rodar o resto localmente.

**Banco de Dados:**
Execute um contêiner PostgreSQL:
```bash
docker run --name postgres_app -e POSTGRES_PASSWORD=postgres -p 5433:5432 -d postgres:15
```

**Backend:**
1. Navegue para `node-crud/`.
2. Instale as dependências: `npm install`
3. Configure o arquivo `.env` baseado no `.env.example`.
4. Rode a aplicação: `npm run dev`

**Frontend:**
1. Navegue para `front-produtos/`.
2. Instale as dependências: `npm install`
3. Rode a aplicação: `npm start`

## Variáveis de Ambiente

O Backend exige as seguintes variáveis configuradas no arquivo `.env` dentro do diretório `node-crud`:

| Variável | Descrição | Valor Padrão (Exemplo) |
|----------|-----------|------------------------|
| `PORT` | Porta onde a API irá rodar | `3000` |
| `HOST` | IP do Host da API | `0.0.0.0` |
| `POSTGRES_USER` | Usuário do banco de dados | `postgres` |
| `POSTGRES_PASSWORD` | Senha do banco de dados | `postgres` |
| `POSTGRES_DB` | Nome do banco de dados | `produtos_db` |
| `POSTGRES_HOST` | Hostname do banco (nome do service Docker ou `localhost`) | `postgres_app` |
| `POSTGRES_PORT` | Porta do banco de dados | `5432` |
| `JWT_SECRET` | Chave secreta para assinatura dos tokens | `sua_chave_secreta_aqui` |
| `CORS_ORIGIN` | URL do frontend permitida para consumo da API | `http://localhost:4200` |

## Screenshots

*(Espaço reservado para imagens futuras do sistema em funcionamento)*

## Melhorias Futuras
- Upload e gestão de imagens para produtos.
- Gráficos no painel com relatórios e histórico de vendas.
- Recuperação de senha por e-mail.
- Testes unitários (Backend e Frontend).

## Aprendizados
- **Integração de Sistemas**: Aprendizado real de como o Angular e o Node.js "conversam" via requisições HTTP seguras, entendendo cabeçalhos, corpo e status code.
- **Segurança com JWT**: Gerenciamento de chaves simétricas, interceptadores e estratégias de expiração e bloqueio de acesso (Guards).
- **Arquitetura Escalável**: Dividir lógicas do Express entre Controllers, Services e Repositories (Utils) facilitou enormemente a adição de novos recursos.
- **Tipagem Estrita com TypeScript**: Substituir variáveis vagas por `Models/Interfaces` concretas preveniu centenas de potenciais erros e bugs em tempo de compilação.
- **Docker**: Containerização com redes locais (Services) conectando Front, Back e DB em uma orquestração unificada, resolvendo o problema do "na minha máquina funciona".

## Licença
Este projeto está sob a licença MIT. Você pode utilizá-lo livremente para estudos ou base de outros projetos pessoais.

## Autor
**Jefferson Braga**  
LinkedIn: www.linkedin.com/in/jefferson-vinicius-1b352a264
