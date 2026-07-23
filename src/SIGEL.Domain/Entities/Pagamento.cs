using SIGEL.Domain.Common;
using SIGEL.Domain.Enums;

namespace SIGEL.Domain.Entities
{
    public class Pagamento : Entity
    {
        public string NumeroDocumento { get; set; } = string.Empty;
        public Guid? CompraId { get; set; }
        public Guid? ContratoId { get; set; }
        public Guid? LicitacaoId { get; set; }
        public string FornecedorNome { get; set; } = string.Empty;
        public string Empresa { get; set; } = string.Empty;
        public string CentroDeCusto { get; set; } = string.Empty;
        public string Categoria { get; set; } = string.Empty;

        public decimal ValorBruto { get; set; }
        public decimal Desconto { get; set; }
        public decimal Juros { get; set; }
        public decimal Multa { get; set; }
        public decimal ValorLiquido => ValorBruto - Desconto + Juros + Multa;

        public string Banco { get; set; } = string.Empty;
        public string Agencia { get; set; } = string.Empty;
        public string Conta { get; set; } = string.Empty;
        public string ChavePIX { get; set; } = string.Empty;

        public MetodoPagamento Metodo { get; set; } = MetodoPagamento.PIX;
        public DateTime DataVencimento { get; set; }
        public DateTime? DataPagamento { get; set; }
        
        public string Status { get; set; } = "Pendente"; // Pendente, Pago, Atrasado, Cancelado
        public string Responsavel { get; set; } = string.Empty;
        public string? Observacoes { get; set; }
    }
}
