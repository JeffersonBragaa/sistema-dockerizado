# PROJECT.md

# Mini Sistema de Gerenciamento de Produtos

## Sobre o Projeto

Este projeto foi desenvolvido inicialmente como um desafio técnico para uma oportunidade de estágio na área de desenvolvimento de software.

Após sua conclusão inicial, o projeto passou a ser utilizado como ambiente de estudos para consolidar conhecimentos em desenvolvimento Full Stack e, futuramente, servir como projeto de portfólio.

O objetivo desta evolução não é transformar o projeto em uma aplicação empresarial complexa, mas sim demonstrar boas práticas de desenvolvimento, organização de código, integração entre tecnologias e evolução contínua de uma aplicação já existente.

---

# Objetivos do Projeto

Este projeto deve demonstrar conhecimentos em:

- Angular
- Node.js
- Express
- PostgreSQL
- Docker
- APIs REST
- Arquitetura Cliente-Servidor
- Integração Front-end e Back-end
- Persistência de Dados
- Autenticação utilizando JWT
- Upload de arquivos
- Responsividade
- Boas práticas de desenvolvimento

---

# Tecnologias Utilizadas

## Front-end

- Angular

## Back-end

- Node.js
- Express

## Banco de Dados

- PostgreSQL

## Ambiente

- Docker
- Docker Compose

---

# Arquitetura

O projeto está dividido em duas aplicações independentes.

Frontend (Angular)

↓

API REST (Node.js + Express)

↓

PostgreSQL

Toda comunicação entre o Front-end e o Back-end deve ocorrer através da API.

O Front-end nunca deve acessar diretamente o banco de dados.

---

# Filosofia da Arquitetura

A arquitetura atual deve ser preservada.

Sempre que possível:

- reutilizar código existente;
- reaproveitar componentes;
- reutilizar rotas;
- reutilizar serviços.

Evite alterar a organização do projeto sem necessidade.

---

# Situação Atual

Atualmente o projeto possui:

- CRUD de produtos;
- integração com PostgreSQL;
- comunicação entre Angular e API;
- persistência dos dados;
- operações básicas de cadastro, edição, exclusão e listagem.

---

# Objetivo da Evolução

O projeto será evoluído gradualmente.

As novas funcionalidades devem complementar a aplicação existente.

Nenhuma melhoria deve descaracterizar o projeto original.

---

# Padrões de Desenvolvimento

Sempre priorizar:

- simplicidade;
- legibilidade;
- manutenção;
- organização;
- consistência.

Evitar:

- código duplicado;
- dependências desnecessárias;
- mudanças estruturais sem necessidade;
- abstrações excessivas.

---

# Convenções

Sempre respeitar:

- nomes atuais das pastas;
- estrutura existente;
- padrão atual do código;
- organização dos componentes;
- organização das rotas.

Caso algum padrão existente apresente problemas, prefira evoluí-lo em vez de substituí-lo.

---

# Melhorias Esperadas

Durante a evolução do projeto poderão ser implementadas funcionalidades como:

- autenticação com JWT;
- cadastro de usuários;
- relacionamento entre usuários e produtos;
- upload de imagens;
- filtros e ordenação;
- melhorias na interface;
- melhorias na experiência do usuário;
- responsividade;
- documentação.

Essas funcionalidades deverão ser implementadas respeitando a arquitetura existente.

---

# Qualidade Esperada

Ao final do projeto espera-se que a aplicação seja capaz de demonstrar:

- organização de código;
- separação de responsabilidades;
- segurança básica;
- boa experiência do usuário;
- código limpo;
- facilidade de manutenção;
- facilidade de evolução.

O objetivo principal não é criar a aplicação mais complexa possível, mas sim uma aplicação sólida, consistente e adequada para apresentação em um portfólio de desenvolvimento Full Stack.

---

# Considerações Finais

Este projeto representa uma etapa importante da evolução técnica do autor.

Toda melhoria realizada deve preservar essa evolução, permitindo que o projeto continue refletindo o processo de aprendizagem, ao mesmo tempo em que demonstra boas práticas de desenvolvimento e capacidade de construção de aplicações modernas.

# Objetivos Não Funcionais

Além das funcionalidades, todas as implementações devem buscar:

- Facilidade de manutenção;
- Código organizado;
- Boa experiência do usuário;
- Segurança;
- Responsividade;
- Escalabilidade moderada;
- Facilidade de entendimento para novos desenvolvedores.