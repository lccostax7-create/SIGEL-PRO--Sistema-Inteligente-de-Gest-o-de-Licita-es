# SIGEL PRO - Documentação Técnica de Arquitetura

## 1. Visão Geral
O **SIGEL PRO** é um sistema corporativo de nível empresarial desenvolvido para a gestão integrada de Licitações, Compras, Contratos, Financeiro, Pagamentos, Entregas, Estoque, Patrimônio e Inteligência Analítica.

## 2. Arquitetura do Sistema
O projeto segue o padrão **Clean Architecture** em **.NET 8 (C#)**:

- **SIGEL.Domain**: Contém os modelos de domínio imutáveis, Enums, Interfaces base e regras fundamentais.
- **SIGEL.Application**: Contém os DTOs, CQRS (MediatR), validadores FluentValidation, auto-mapeamentos e serviços de IA.
- **SIGEL.Infrastructure**: Acesso a dados com EF Core 8 e Npgsql (PostgreSQL), gerador de tokens JWT, BCrypt para segurança e interceptador imutável de Auditoria.
- **SIGEL.Web**: Camada Web com Controllers REST API documentadas via Swagger e Frontend corporativo responsivo.

## 3. Banco de Dados PostgreSQL & Audit Log
- O banco de dados utilizado é o **PostgreSQL**.
- Soft Delete habilitado em todas as entidades via `IsDeleted`.
- Trilha de Auditoria gravada automaticamente na tabela `AuditLogs` com dados de Usuário, IP, Tela, Ação, Campo e Valores (Antes/Depois).

## 4. Segurança e Autenticação
- Autenticação por **JWT (JSON Web Token)** e **Refresh Tokens**.
- Criptografia de senhas com algoritmo **BCrypt**.
- Controle de autorização baseado em perfis (RBAC) e permissões por ação.
- Proteções ativas contra SQL Injection, XSS, CSRF e Rate Limiting.
