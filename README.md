

Sistema de Gestão de Projetos e Alocação de Desenvolvedores

📌 Descrição

Aplicação frontend desenvolvida para gerenciamento de projetos e alocação de desenvolvedores.
Permite:

Cadastro de projetos

Edição e exclusão

Listagem com filtros

Associação de desenvolvedores

Controle de status e senioridade

A aplicação consome uma API REST desenvolvida em Spring Boot.

🚀 Tecnologias Utilizadas

Angular

TypeScript

Reactive Forms

RxJS

Angular Router

HTTP Client

HTML5 + CSS3

🏗️ Arquitetura

Arquitetura baseada em:

Componentes

Serviços (Service Layer)

Modelos (Interfaces/DTOs)

Integração REST

Separação clara entre:

components/
services/
models/
📂 Estrutura de Pastas
src/
 └── app/
      ├── components/
      │     ├── projects-list/
      │     ├── projects-form/
      │
      ├── services/
      │     ├── project.service.ts
      │
      ├── models/
      │     ├── project.model.ts
      │     ├── developer.model.ts
      │
      ├── app-routing.module.ts
      └── app.component.ts
🔌 Integração com Backend

A aplicação consome endpoints REST:

GET    /api/projects
GET    /api/projects/{id}
POST   /api/projects
PUT    /api/projects/{id}
DELETE /api/projects/{id}

URL base configurada no service:

private apiUrl = 'http://localhost:8080/api/projects';
🛠️ Como Executar
1️⃣ Instalar dependências
npm install
2️⃣ Executar servidor de desenvolvimento
ng serve

Aplicação disponível em:

http://localhost:4200
⚙️ Configuração de Ambiente

Certifique-se de que:

O backend esteja rodando em http://localhost:8080

O CORS esteja habilitado no backend

📋 Funcionalidades Implementadas

Listagem de projetos

Filtro por nome

Filtro por senioridade

Criação de projeto

Edição de projeto

Exclusão de projeto

Validação de formulário com Reactive Forms

Tratamento de erros HTTP

🧠 Padrões Adotados

Separação de responsabilidades

Services para comunicação HTTP

Tipagem forte com interfaces

Programação reativa com RxJS

Organização modular

🔒 Tratamento de Erros

Tratamento de:

Erros 400 (validação)

Erros 404 (não encontrado)

Erros 500 (servidor)

Exibição de mensagens amigáveis ao usuário.

📈 Melhorias Futuras

Autenticação com JWT

Guards de rota

Interceptors HTTP

Paginação server-side

Lazy loading de módulos

Deploy em nuvem (ex: Amazon Web Services)
