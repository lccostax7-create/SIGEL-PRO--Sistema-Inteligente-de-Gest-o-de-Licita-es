using SIGEL.Domain.Common;
using SIGEL.Domain.Enums;

namespace SIGEL.Domain.Entities
{
    public class Licitacao : Entity
    {
        public string Numero { get; set; } = string.Empty;
        public int Ano { get; set; } = DateTime.UtcNow.Year;
        public string NumeroProcesso { get; set; } = string.Empty;
        public string Objeto { get; set; } = string.Empty;
        public ModalidadeLicitacao Modalidade { get; set; }
        public string Orgao { get; set; } = string.Empty;
        public string Empresa { get; set; } = string.Empty;
        public string FornecedorVencedor { get; set; } = string.Empty;
        public string Categoria { get; set; } = string.Empty;
        public string Subcategoria { get; set; } = string.Empty;
        public string CentroDeCusto { get; set; } = string.Empty;
        public string Responsavel { get; set; } = string.Empty;
        public string Gestor { get; set; } = string.Empty;
        public string Fiscal { get; set; } = string.Empty;
        
        public decimal ValorEstimado { get; set; }
        public decimal ValorHomologado { get; set; }
        public decimal ValorContratado { get; set; }

        public DateTime DataPublicacao { get; set; }
        public DateTime DataAbertura { get; set; }
        public DateTime? DataHomologacao { get; set; }
        public int PrazoDias { get; set; }

        public StatusLicitacao Status { get; set; } = StatusLicitacao.Planejamento;
        public string Prioridade { get; set; } = "Média"; // Baixa, Média, Alta, Urgente
        public string? Observacoes { get; set; }
        public string? Etiquetas { get; set; } // JSON array ou tags separadas por vírgula

        // Navigation Collections
        public virtual ICollection<Compra> Compras { get; set; } = new List<Compra>();
        public virtual ICollection<Contrato> Contratos { get; set; } = new List<Contrato>();
    }
}
