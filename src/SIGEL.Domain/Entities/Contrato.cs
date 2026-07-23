using SIGEL.Domain.Common;

namespace SIGEL.Domain.Entities
{
    public class Contrato : Entity
    {
        public string Numero { get; set; } = string.Empty;
        public string Empresa { get; set; } = string.Empty;
        public string FornecedorRazaoSocial { get; set; } = string.Empty;
        public string FornecedorCNPJ { get; set; } = string.Empty;
        public Guid? LicitacaoId { get; set; }
        public virtual Licitacao? Licitacao { get; set; }

        public string Objeto { get; set; } = string.Empty;
        public decimal ValorTotal { get; set; }
        public int PrazoMeses { get; set; }
        public DateTime DataInicioVigencia { get; set; }
        public DateTime DataFimVigencia { get; set; }

        public bool PermiteRenovacao { get; set; } = true;
        public string IndiceReajuste { get; set; } = "IPCA";
        public decimal ValorGarantia { get; set; }
        
        public string Responsavel { get; set; } = string.Empty;
        public string Gestor { get; set; } = string.Empty;
        public string Fiscal { get; set; } = string.Empty;
        
        public string Status { get; set; } = "Ativo"; // Ativo, Encerrado, EmRenovacao, Suspenso, Rescindido
        public string? Observacoes { get; set; }
    }
}
