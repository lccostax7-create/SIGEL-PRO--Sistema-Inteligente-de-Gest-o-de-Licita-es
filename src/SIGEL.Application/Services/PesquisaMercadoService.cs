namespace SIGEL.Application.Services
{
    public class CotacaoItemModel
    {
        public string Fornecedor { get; set; } = string.Empty;
        public decimal ValorUnitario { get; set; }
        public decimal Frete { get; set; }
        public decimal ValorTotal => ValorUnitario + Frete;
        public int PrazoEntregaDias { get; set; }
        public string Garantia { get; set; } = string.Empty;
    }

    public class PesquisaMercadoResultado
    {
        public decimal MenorPreco { get; set; }
        public decimal MaiorPreco { get; set; }
        public decimal PrecoMedio { get; set; }
        public decimal EconomiaGerada { get; set; }
        public decimal DiferencaPercentual { get; set; }
        public string FornecedorVencedor { get; set; } = string.Empty;
        public List<CotacaoItemModel> RankingOrdenado { get; set; } = new();
    }

    public class PesquisaMercadoService
    {
        public PesquisaMercadoResultado CalcularPesquisaMercado(List<CotacaoItemModel> cotacoes)
        {
            if (cotacoes == null || !cotacoes.Any())
            {
                return new PesquisaMercadoResultado();
            }

            var ranking = cotacoes.OrderBy(c => c.ValorTotal).ToList();
            var menor = ranking.First().ValorTotal;
            var maior = ranking.Last().ValorTotal;
            var medio = cotacoes.Average(c => c.ValorTotal);
            var economia = medio - menor;
            var difPerc = medio > 0 ? (economia / medio) * 100 : 0;

            return new PesquisaMercadoResultado
            {
                MenorPreco = menor,
                MaiorPreco = maior,
                PrecoMedio = Math.Round(medio, 2),
                EconomiaGerada = Math.Round(economia, 2),
                DiferencaPercentual = Math.Round(difPerc, 2),
                FornecedorVencedor = ranking.First().Fornecedor,
                RankingOrdenado = ranking
            };
        }
    }
}
