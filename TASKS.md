# TASKS.md

# Roadmap de Evolução do Projeto

## Objetivo

Este documento define todas as etapas de evolução deste projeto.

As tarefas devem ser executadas exatamente na ordem apresentada.

Uma nova fase somente poderá ser iniciada após a conclusão da fase anterior.

Ao finalizar cada etapa, apresente um relatório contendo:

- Resumo da implementação;
- Arquivos alterados;
- Como testar;
- Possíveis impactos.

---

# Fase 1 - Análise do Projeto

## Objetivo

Compreender completamente a aplicação antes de realizar qualquer alteração.

## Atividades

- Ler toda a estrutura do projeto;
- Identificar arquitetura;
- Identificar dependências;
- Mapear o fluxo da aplicação;
- Identificar possíveis melhorias;
- Identificar possíveis riscos.

## Restrições

Não alterar nenhum arquivo.

Não instalar dependências.

Não criar novos arquivos.

## Critério de Conclusão

Gerar um relatório contendo:

- arquitetura encontrada;
- pontos fortes;
- pontos de melhoria;
- possíveis riscos;
- plano para a Fase 2.

---

# Fase 2 - Modernização da Interface

## Objetivo

Atualizar a interface para um visual moderno e profissional.

## Atividades

Melhorar:

- layout;
- tipografia;
- espaçamento;
- cores;
- componentes;
- botões;
- formulários;
- tabelas;
- feedback visual;
- estados de carregamento;
- mensagens de erro;
- mensagens de sucesso.

Garantir responsividade completa.

## Restrições

Não alterar a lógica de negócio.

Não alterar o funcionamento do CRUD.

## Critério de Conclusão

Toda a interface deve permanecer funcional e responsiva.

---

# Fase 3 - Autenticação

## Objetivo

Adicionar autenticação baseada em JWT.

## Backend

Implementar:

- cadastro de usuários;
- login;
- hash de senha;
- geração de JWT;
- middleware de autenticação;
- proteção das rotas.

## Banco

Criar tabela de usuários.

Relacionamento:

Usuário (1)

↓

Produtos (N)

Cada usuário deverá possuir apenas seus próprios produtos.

## Restrições

Não alterar a lógica principal do CRUD.

Modificar apenas o necessário para suportar autenticação.

## Critério de Conclusão

Usuários autenticados conseguem acessar apenas seus próprios dados.

---

# Fase 4 - Integração da Autenticação no Front-end

## Objetivo

Criar toda a experiência de autenticação.

## Implementar

- Tela de Login;
- Tela de Cadastro;
- Logout;
- Guards;
- Interceptor para JWT;
- Tratamento de expiração do token.

## Critério de Conclusão

O usuário consegue:

- cadastrar-se;
- autenticar-se;
- permanecer autenticado;
- realizar logout.

---

# Fase 5 - Evolução do CRUD

## Objetivo

Adaptar o CRUD para trabalhar com usuários autenticados.

## Implementar

Associar automaticamente cada produto ao usuário autenticado.

Garantir que:

- um usuário não visualize produtos de outro;
- um usuário não altere produtos de outro;
- um usuário não exclua produtos de outro.

## Critério de Conclusão

Todas as operações devem respeitar o usuário autenticado.

---

# Fase 6 - Upload de Imagens

## Objetivo

Adicionar suporte para imagens dos produtos.

## Implementar

Backend

- upload;
- armazenamento;
- rota para servir imagens.

Frontend

- seleção da imagem;
- pré-visualização;
- exibição da imagem na listagem;
- exibição da imagem na edição.

## Critério de Conclusão

Cada produto poderá possuir uma imagem.

---

# Fase 7 - Pesquisa, Filtros e Ordenação

## Objetivo

Melhorar a navegação dos produtos.

## Implementar

Pesquisa por nome.

Filtros:

- mais recente;
- mais antigo;
- menor preço;
- maior preço;
- data de cadastro.

## Critério de Conclusão

Todos os filtros funcionando corretamente.

---

# Fase 8 - Melhorias Gerais

## Objetivo

Melhorar a experiência do usuário.

## Implementar

- confirmação antes da exclusão;
- loading;
- snackbars;
- validações;
- estados vazios;
- tratamento de erros;
- melhorias de acessibilidade.

## Critério de Conclusão

Aplicação consistente e agradável de utilizar.

---

# Fase 9 - README

## Objetivo

Criar uma documentação profissional.

## O README deverá conter

- apresentação;
- tecnologias;
- arquitetura;
- funcionalidades;
- instalação;
- Docker;
- banco de dados;
- autenticação;
- estrutura das pastas;
- variáveis de ambiente;
- endpoints;
- melhorias futuras;
- imagens do projeto;
- licença.

## Critério de Conclusão

README completo em Markdown.

---

# Fase 10 - Acabamento Final e Limpeza (Concluída)

## Objetivo
Deixar o projeto limpo, estruturado, auditado e pronto para publicação no GitHub como portfólio.

## Conclusão
Projeto refatorado (Fase 7) e limpo (Fase 8 e 10). Sem arquivos residuais, uso do `any` extinto, documentação moderna gerada e testes 100% aprovados.

---

# Regras Gerais

Durante qualquer implementação:

- Não reescreva módulos completos sem necessidade;
- Preserve a arquitetura existente;
- Preserve a lógica do autor;
- Reutilize código sempre que possível;
- Evite instalar dependências desnecessárias;
- Garanta que o projeto permaneça funcional ao final de cada fase.

Nunca execute duas fases simultaneamente.

Sempre aguarde autorização antes de iniciar a próxima fase.