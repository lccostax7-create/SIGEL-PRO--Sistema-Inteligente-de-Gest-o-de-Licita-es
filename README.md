# SIGEL PRO
## Sistema Inteligente de Gestão de Licitações, Compras, Contratos, Financeiro e Patrimônio

O **SIGEL PRO** é uma solução corporativa de nível empresarial desenvolvida em **Clean Architecture .NET 8 (C#)**, **PostgreSQL** e **Interface Web Responsiva Premium** inspirada nos padrões visuais do Microsoft 365, Azure Portal, Power BI, SAP Fiori, Monday.com e Notion.

---

## 🚀 Como Executar Instantaneamente (Node.js)

Como o ambiente possui **Node.js** instalado, você pode rodar a interface interativa imediatamente executando:

```bash
npm start
```
Ou:
```bash
node server.js
```

Em seguida, abra seu navegador em: **`http://localhost:5000`**

---

## 🛠️ Solução Completa .NET 8 (C# / Visual Studio 2022 / 2025)

A solução C# está totalmente estruturada na pasta raiz:

- **`SIGEL.sln`**: Arquivo de Solução do Visual Studio.
- **`src/SIGEL.Domain`**: Entidades do sistema, Enums e Audit Log.
- **`src/SIGEL.Application`**: DTOs, Serviços de Inteligência Artificial e Pesquisa de Mercado.
- **`src/SIGEL.Infrastructure`**: EF Core 8 com Npgsql (PostgreSQL), JWT, BCrypt, Security Logs.
- **`src/SIGEL.Web`**: REST API Controllers e Frontend Web.

### Compilação e Execução via .NET CLI:
```bash
dotnet restore
dotnet build SIGEL.sln
dotnet run --project src/SIGEL.Web/SIGEL.Web.csproj
```

---

## 🛢️ Banco de Dados PostgreSQL

O script SQL de inicialização contendo toda a estrutura de tabelas, índices, triggers e dados iniciais de teste (Seed Data) está localizado em:
`scripts/init_postgres.sql`

---

## 📑 Documentação Adicional
- [Documentação Técnica de Arquitetura](docs/DOCUMENTACAO_TECNICA.md)
- [Manual do Usuário](docs/MANUAL_USUARIO.md)
