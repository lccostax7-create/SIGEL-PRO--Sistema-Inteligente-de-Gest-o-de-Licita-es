using SIGEL.Domain.Common;

namespace SIGEL.Domain.Entities
{
    public class AuditLog
    {
        public Guid Id { get; set; } = Guid.NewGuid();
        public string Usuario { get; set; } = string.Empty;
        public string IP { get; set; } = string.Empty;
        public DateTime Timestamp { get; set; } = DateTime.UtcNow;
        public string Tela { get; set; } = string.Empty;
        public string Acao { get; set; } = string.Empty; // Criar, Editar, Excluir, Aprovar, Visualizar
        public string EntidadeNome { get; set; } = string.Empty;
        public string? CampoAlterado { get; set; }
        public string? ValorAntigo { get; set; }
        public string? ValorNovo { get; set; }
    }

    public class Usuario : Entity
    {
        public string NomeCompleto { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string PasswordHash { get; set; } = string.Empty;
        public string Cargo { get; set; } = string.Empty;
        public string Perfil { get; set; } = "Administrador"; // Administrador, Diretoria, Gerente, Comprador, Financeiro, Fiscal, Gestor, Almoxarifado, Consulta
        public bool MfaHabilitado { get; set; } = false;
        public string Status { get; set; } = "Ativo";
        public DateTime? UltimoAcesso { get; set; }
    }
}
