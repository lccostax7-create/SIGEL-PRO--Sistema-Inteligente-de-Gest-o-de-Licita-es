using SIGEL.Domain.Common;

namespace SIGEL.Domain.Entities
{
    public class Compra : Entity
    {
        public string Numero { get; set; } = string.Empty;
        public Guid? LicitacaoId { get; set; }
        public virtual Licitacao? Licitacao { get; set; }
        public string? NumeroContrato { get; set; }
        public string NumeroProcesso { get; set; } = string.Empty;
        public string NumeroSolicitacao { get; set; } = string.Empty;
        public string Objeto { get; set; } = string.Empty;
        public string Categoria { get; set; } = string.Empty;
        public string Subcategoria { get; set; } = string.Empty;
        public string CentroDeCusto { get; set; } = string.Empty;

        public decimal Quantidade { get; set; }
        public string Unidade { get; set; } = "UN";
        public decimal ValorUnitario { get; set; }
        public decimal Desconto { get; set; }
        public decimal Frete { get; set; }
        public decimal Impostos { get; set; }
        public decimal ValorTotal => (Quantidade * ValorUnitario) - Desconto + Frete + Impostos;

        public string FornecedorNome { get; set; } = string.Empty;
        public string FornecedorCNPJ { get; set; } = string.Empty;
        public string LojaMarketplace { get; set; } = string.Empty;
        public string LinkCompra { get; set; } = string.Empty; // URL do site/loja/marketplace de compra
        public string Telefone { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string EnderecoCompleto { get; set; } = string.Empty;

        public string Solicitante { get; set; } = string.Empty;
        public string Aprovador { get; set; } = string.Empty;

        public DateTime DataSolicitacao { get; set; } = DateTime.UtcNow;
        public DateTime? DataCompra { get; set; }
        public DateTime? DataPrevistaRecebimento { get; set; }
        public DateTime? DataRecebimento { get; set; }

        public string? NotaFiscalNumero { get; set; }
        public string Situacao { get; set; } = "Solicitado"; // Solicitado, Aprovado, Comprado, Recebido, Recusado
        public string? Observacoes { get; set; }
    }
}
