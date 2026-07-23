-- ====================================================================
-- SIGEL PRO - Sistema Inteligente de Gestão de Licitações
-- SCRIPT DE INICIALIZAÇÃO BANCO DE DADOS POSTGRESQL
-- Data: 2026-07-23
-- ====================================================================

-- Habilitar Extensão UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- --------------------------------------------------------------------
-- 1. TABELA DE USUÁRIOS E PERMISSÕES
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public."Usuarios" (
    "Id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "NomeCompleto" VARCHAR(200) NOT NULL,
    "Email" VARCHAR(150) UNIQUE NOT NULL,
    "PasswordHash" VARCHAR(255) NOT NULL,
    "Cargo" VARCHAR(100) NOT NULL,
    "Perfil" VARCHAR(50) NOT NULL DEFAULT 'Administrador',
    "MfaHabilitado" BOOLEAN NOT NULL DEFAULT FALSE,
    "Status" VARCHAR(20) NOT NULL DEFAULT 'Ativo',
    "UltimoAcesso" TIMESTAMP WITH TIME ZONE NULL,
    "CreatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "CreatedBy" VARCHAR(100) NULL,
    "UpdatedAt" TIMESTAMP WITH TIME ZONE NULL,
    "UpdatedBy" VARCHAR(100) NULL,
    "IsDeleted" BOOLEAN NOT NULL DEFAULT FALSE,
    "DeletedAt" TIMESTAMP WITH TIME ZONE NULL,
    "DeletedBy" VARCHAR(100) NULL
);

-- --------------------------------------------------------------------
-- 2. TABELA DE LICITAÇÕES
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public."Licitacoes" (
    "Id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "Numero" VARCHAR(50) NOT NULL,
    "Ano" INT NOT NULL DEFAULT 2026,
    "NumeroProcesso" VARCHAR(50) NOT NULL,
    "Objeto" TEXT NOT NULL,
    "Modalidade" INT NOT NULL,
    "Orgao" VARCHAR(200) NOT NULL,
    "Empresa" VARCHAR(200) NOT NULL,
    "FornecedorVencedor" VARCHAR(200) NULL,
    "Categoria" VARCHAR(100) NOT NULL,
    "Subcategoria" VARCHAR(100) NOT NULL,
    "CentroDeCusto" VARCHAR(100) NOT NULL,
    "Responsavel" VARCHAR(150) NOT NULL,
    "Gestor" VARCHAR(150) NOT NULL,
    "Fiscal" VARCHAR(150) NOT NULL,
    "ValorEstimado" DECIMAL(18,2) NOT NULL DEFAULT 0.00,
    "ValorHomologado" DECIMAL(18,2) NOT NULL DEFAULT 0.00,
    "ValorContratado" DECIMAL(18,2) NOT NULL DEFAULT 0.00,
    "DataPublicacao" TIMESTAMP WITH TIME ZONE NOT NULL,
    "DataAbertura" TIMESTAMP WITH TIME ZONE NOT NULL,
    "DataHomologacao" TIMESTAMP WITH TIME ZONE NULL,
    "PrazoDias" INT NOT NULL DEFAULT 30,
    "Status" INT NOT NULL DEFAULT 1,
    "Prioridade" VARCHAR(20) NOT NULL DEFAULT 'Média',
    "Observacoes" TEXT NULL,
    "Etiquetas" TEXT NULL,
    "CreatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "CreatedBy" VARCHAR(100) NULL,
    "UpdatedAt" TIMESTAMP WITH TIME ZONE NULL,
    "UpdatedBy" VARCHAR(100) NULL,
    "IsDeleted" BOOLEAN NOT NULL DEFAULT FALSE,
    "DeletedAt" TIMESTAMP WITH TIME ZONE NULL,
    "DeletedBy" VARCHAR(100) NULL
);

-- --------------------------------------------------------------------
-- 3. TABELA DE FORNECEDORES
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public."Fornecedores" (
    "Id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "RazaoSocial" VARCHAR(200) NOT NULL,
    "NomeFantasia" VARCHAR(200) NOT NULL,
    "CNPJ" VARCHAR(20) UNIQUE NOT NULL,
    "InscricaoEstadual" VARCHAR(30) NULL,
    "InscricaoMunicipal" VARCHAR(30) NULL,
    "CNAE" VARCHAR(20) NULL,
    "RepresentanteNome" VARCHAR(150) NOT NULL,
    "RepresentanteCPF" VARCHAR(20) NULL,
    "Telefone" VARCHAR(30) NOT NULL,
    "WhatsApp" VARCHAR(30) NULL,
    "Email" VARCHAR(150) NOT NULL,
    "Website" VARCHAR(150) NULL,
    "Banco" VARCHAR(50) NULL,
    "Agencia" VARCHAR(20) NULL,
    "Conta" VARCHAR(30) NULL,
    "ChavePIX" VARCHAR(100) NULL,
    "Endereco" VARCHAR(200) NOT NULL,
    "Cidade" VARCHAR(100) NOT NULL,
    "Estado" VARCHAR(10) NOT NULL,
    "CEP" VARCHAR(15) NOT NULL,
    "Pais" VARCHAR(50) NOT NULL DEFAULT 'Brasil',
    "AvaliacaoNota" DOUBLE PRECISION NOT NULL DEFAULT 5.0,
    "Situacao" VARCHAR(30) NOT NULL DEFAULT 'Ativo',
    "HistoricoObservacoes" TEXT NULL,
    "CreatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "CreatedBy" VARCHAR(100) NULL,
    "UpdatedAt" TIMESTAMP WITH TIME ZONE NULL,
    "UpdatedBy" VARCHAR(100) NULL,
    "IsDeleted" BOOLEAN NOT NULL DEFAULT FALSE,
    "DeletedAt" TIMESTAMP WITH TIME ZONE NULL,
    "DeletedBy" VARCHAR(100) NULL
);

-- --------------------------------------------------------------------
-- 4. TABELA DE COMPRAS
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public."Compras" (
    "Id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "Numero" VARCHAR(50) NOT NULL,
    "LicitacaoId" UUID NULL REFERENCES public."Licitacoes"("Id"),
    "NumeroContrato" VARCHAR(50) NULL,
    "NumeroProcesso" VARCHAR(50) NOT NULL,
    "NumeroSolicitacao" VARCHAR(50) NOT NULL,
    "Objeto" TEXT NOT NULL,
    "Categoria" VARCHAR(100) NOT NULL,
    "Subcategoria" VARCHAR(100) NOT NULL,
    "CentroDeCusto" VARCHAR(100) NOT NULL,
    "Quantidade" DECIMAL(18,2) NOT NULL DEFAULT 1,
    "Unidade" VARCHAR(20) NOT NULL DEFAULT 'UN',
    "ValorUnitario" DECIMAL(18,2) NOT NULL DEFAULT 0.00,
    "Desconto" DECIMAL(18,2) NOT NULL DEFAULT 0.00,
    "Frete" DECIMAL(18,2) NOT NULL DEFAULT 0.00,
    "Impostos" DECIMAL(18,2) NOT NULL DEFAULT 0.00,
    "FornecedorNome" VARCHAR(200) NOT NULL,
    "FornecedorCNPJ" VARCHAR(20) NOT NULL,
    "LojaMarketplace" VARCHAR(150) NULL,
    "Telefone" VARCHAR(30) NULL,
    "Email" VARCHAR(150) NULL,
    "EnderecoCompleto" TEXT NULL,
    "Solicitante" VARCHAR(150) NOT NULL,
    "Aprovador" VARCHAR(150) NOT NULL,
    "DataSolicitacao" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "DataCompra" TIMESTAMP WITH TIME ZONE NULL,
    "DataPrevistaRecebimento" TIMESTAMP WITH TIME ZONE NULL,
    "DataRecebimento" TIMESTAMP WITH TIME ZONE NULL,
    "NotaFiscalNumero" VARCHAR(50) NULL,
    "Situacao" VARCHAR(30) NOT NULL DEFAULT 'Solicitado',
    "Observacoes" TEXT NULL,
    "CreatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "CreatedBy" VARCHAR(100) NULL,
    "UpdatedAt" TIMESTAMP WITH TIME ZONE NULL,
    "UpdatedBy" VARCHAR(100) NULL,
    "IsDeleted" BOOLEAN NOT NULL DEFAULT FALSE,
    "DeletedAt" TIMESTAMP WITH TIME ZONE NULL,
    "DeletedBy" VARCHAR(100) NULL
);

-- --------------------------------------------------------------------
-- 5. TABELA DE CONTRATOS
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public."Contratos" (
    "Id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "Numero" VARCHAR(50) NOT NULL,
    "Empresa" VARCHAR(200) NOT NULL,
    "FornecedorRazaoSocial" VARCHAR(200) NOT NULL,
    "FornecedorCNPJ" VARCHAR(20) NOT NULL,
    "LicitacaoId" UUID NULL REFERENCES public."Licitacoes"("Id"),
    "Objeto" TEXT NOT NULL,
    "ValorTotal" DECIMAL(18,2) NOT NULL DEFAULT 0.00,
    "PrazoMeses" INT NOT NULL DEFAULT 12,
    "DataInicioVigencia" TIMESTAMP WITH TIME ZONE NOT NULL,
    "DataFimVigencia" TIMESTAMP WITH TIME ZONE NOT NULL,
    "PermiteRenovacao" BOOLEAN NOT NULL DEFAULT TRUE,
    "IndiceReajuste" VARCHAR(50) NOT NULL DEFAULT 'IPCA',
    "ValorGarantia" DECIMAL(18,2) NOT NULL DEFAULT 0.00,
    "Responsavel" VARCHAR(150) NOT NULL,
    "Gestor" VARCHAR(150) NOT NULL,
    "Fiscal" VARCHAR(150) NOT NULL,
    "Status" VARCHAR(30) NOT NULL DEFAULT 'Ativo',
    "Observacoes" TEXT NULL,
    "CreatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "CreatedBy" VARCHAR(100) NULL,
    "UpdatedAt" TIMESTAMP WITH TIME ZONE NULL,
    "UpdatedBy" VARCHAR(100) NULL,
    "IsDeleted" BOOLEAN NOT NULL DEFAULT FALSE,
    "DeletedAt" TIMESTAMP WITH TIME ZONE NULL,
    "DeletedBy" VARCHAR(100) NULL
);

-- --------------------------------------------------------------------
-- 6. TABELA DE PAGAMENTOS
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public."Pagamentos" (
    "Id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "NumeroDocumento" VARCHAR(50) NOT NULL,
    "CompraId" UUID NULL REFERENCES public."Compras"("Id"),
    "ContratoId" UUID NULL REFERENCES public."Contratos"("Id"),
    "LicitacaoId" UUID NULL REFERENCES public."Licitacoes"("Id"),
    "FornecedorNome" VARCHAR(200) NOT NULL,
    "Empresa" VARCHAR(200) NOT NULL,
    "CentroDeCusto" VARCHAR(100) NOT NULL,
    "Categoria" VARCHAR(100) NOT NULL,
    "ValorBruto" DECIMAL(18,2) NOT NULL DEFAULT 0.00,
    "Desconto" DECIMAL(18,2) NOT NULL DEFAULT 0.00,
    "Juros" DECIMAL(18,2) NOT NULL DEFAULT 0.00,
    "Multa" DECIMAL(18,2) NOT NULL DEFAULT 0.00,
    "Banco" VARCHAR(50) NULL,
    "Agencia" VARCHAR(20) NULL,
    "Conta" VARCHAR(30) NULL,
    "ChavePIX" VARCHAR(100) NULL,
    "Metodo" INT NOT NULL DEFAULT 1,
    "DataVencimento" TIMESTAMP WITH TIME ZONE NOT NULL,
    "DataPagamento" TIMESTAMP WITH TIME ZONE NULL,
    "Status" VARCHAR(30) NOT NULL DEFAULT 'Pendente',
    "Responsavel" VARCHAR(150) NOT NULL,
    "Observacoes" TEXT NULL,
    "CreatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "CreatedBy" VARCHAR(100) NULL,
    "UpdatedAt" TIMESTAMP WITH TIME ZONE NULL,
    "UpdatedBy" VARCHAR(100) NULL,
    "IsDeleted" BOOLEAN NOT NULL DEFAULT FALSE,
    "DeletedAt" TIMESTAMP WITH TIME ZONE NULL,
    "DeletedBy" VARCHAR(100) NULL
);

-- --------------------------------------------------------------------
-- 7. TABELA DE AUDITORIA COMPLETA (IMUTÁVEL)
-- --------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public."AuditLogs" (
    "Id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "Usuario" VARCHAR(150) NOT NULL,
    "IP" VARCHAR(50) NOT NULL,
    "Timestamp" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "Tela" VARCHAR(100) NOT NULL,
    "Acao" VARCHAR(50) NOT NULL,
    "EntidadeNome" VARCHAR(100) NOT NULL,
    "CampoAlterado" VARCHAR(100) NULL,
    "ValorAntigo" TEXT NULL,
    "ValorNovo" TEXT NULL
);

-- --------------------------------------------------------------------
-- SEED DATA - DADOS INICIAIS DE DEMONSTRAÇÃO
-- --------------------------------------------------------------------
INSERT INTO public."Usuarios" ("NomeCompleto", "Email", "PasswordHash", "Cargo", "Perfil")
VALUES ('Lucas Silva (Administrador)', 'admin@sigelpro.com.br', '$2a$11$e.f15XN.161W08rW2JtC8e1Z/2.9s...HASH', 'Diretor de TI', 'Administrador')
ON CONFLICT DO NOTHING;

INSERT INTO public."Fornecedores" ("RazaoSocial", "NomeFantasia", "CNPJ", "RepresentanteNome", "Telefone", "Email", "Cidade", "Estado", "CEP", "Situacao")
VALUES 
('TechCorp Soluções em TI Ltda', 'TechCorp Brasil', '12.345.678/0001-90', 'Carlos Eduaro', '(11) 3456-7890', 'contato@techcorp.com.br', 'São Paulo', 'SP', '01000-000', 'Ativo'),
('Global Logística e Transportes S/A', 'Global Log', '98.765.432/0001-11', 'Ana Maria', '(21) 2233-4455', 'vendas@globallog.com.br', 'Rio de Janeiro', 'RJ', '20000-000', 'Ativo')
ON CONFLICT DO NOTHING;

INSERT INTO public."Licitacoes" ("Numero", "Ano", "NumeroProcesso", "Objeto", "Modalidade", "Orgao", "Empresa", "Categoria", "Subcategoria", "CentroDeCusto", "Responsavel", "Gestor", "Fiscal", "ValorEstimado", "ValorHomologado", "ValorContratado", "DataPublicacao", "DataAbertura", "Status", "Prioridade")
VALUES 
('PE-001/2026', 2026, 'PROC-2026-089', 'Aquisição de Servidores de Alta Performance e Licenças de Software', 1, 'Secretaria de Tecnologia e Inovação', 'SIGEL Soluções', 'Tecnologia', 'Infraestrutura', 'TI-CC-01', 'Lucas Costa', 'Mariana Santos', 'Roberto Lima', 450000.00, 410000.00, 410000.00, CURRENT_TIMESTAMP - INTERVAL '10 days', CURRENT_TIMESTAMP + INTERVAL '5 days', 3, 'Alta'),
('CC-002/2026', 2026, 'PROC-2026-104', 'Prestação de Serviços Contínuos de Limpeza, Conservação e Segurança Patrimonial', 2, 'Diretoria de Administração e Logística', 'SIGEL Soluções', 'Serviços', 'Terceirização', 'ADM-CC-04', 'Juliana Paes', 'Fernando Rocha', 'Patrícia Souza', 850000.00, 820000.00, 820000.00, CURRENT_TIMESTAMP - INTERVAL '20 days', CURRENT_TIMESTAMP - INTERVAL '2 days', 6, 'Urgente')
ON CONFLICT DO NOTHING;

-- FIM DO SCRIPT
