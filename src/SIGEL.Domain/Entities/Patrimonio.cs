using SIGEL.Domain.Common;

namespace SIGEL.Domain.Entities
{
    public class Patrimonio : Entity
    {
        public string NumeroPatrimonial { get; set; } = string.Empty; // Tombamento
        public string Descricao { get; set; } = string.Empty;
        public string Categoria { get; set; } = string.Empty;
        public string FornecedorNome { get; set; } = string.Empty;
        public decimal ValorAquisicao { get; set; }
        public DateTime DataAquisicao { get; set; }
        public int GarantiaMeses { get; set; }
        public int VidaUtilAnos { get; set; } = 5;

        public string Localizacao { get; set; } = string.Empty;
        public string Setor { get; set; } = string.Empty;
        public string Responsavel { get; set; } = string.Empty;
        public string NumeroSerie { get; set; } = string.Empty;
        public string Situacao { get; set; } = "Em Uso"; // Em Uso, Em Manutenção, Baixado, Disponível
        public string? Observacoes { get; set; }
    }

    public class EstoqueItem : Entity
    {
        public string Codigo { get; set; } = string.Empty;
        public string ProdutoDescricao { get; set; } = string.Empty;
        public string Categoria { get; set; } = string.Empty;
        public string Localizacao { get; set; } = string.Empty;
        public decimal QuantidadeAtual { get; set; }
        public decimal QuantidadeMinima { get; set; } = 10;
        public decimal ValorUnitario { get; set; }
        public string UnidadeMedida { get; set; } = "UN";
        public string FornecedorPrincipal { get; set; } = string.Empty;
        public DateTime UltimaMovimentacao { get; set; } = DateTime.UtcNow;
        public string Responsavel { get; set; } = string.Empty;
    }
}
