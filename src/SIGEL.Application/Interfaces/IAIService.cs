namespace SIGEL.Application.Interfaces
{
    public class AIEditalResumoResult
    {
        public string ObjetoResumido { get; set; } = string.Empty;
        public List<string> PontosAtencao { get; set; } = new();
        public List<string> RequisitosHabilitacao { get; set; } = new();
        public decimal RiscoEstimadoPercentual { get; set; }
        public string ParecerPreliminar { get; set; } = string.Empty;
    }

    public class AIPropostaComparacaoResult
    {
        public string FornecedorRecomendado { get; set; } = string.Empty;
        public decimal EconomiaEstimadaValor { get; set; }
        public decimal EconomiaEstimadaPercentual { get; set; }
        public List<string> AnomaliasPrecoDetectadas { get; set; } = new();
        public string AnaliseQualitativa { get; set; } = string.Empty;
    }

    public interface IAIService
    {
        Task<AIEditalResumoResult> AnalisarEditalAsync(string objeto, decimal valorEstimado, string modalidade);
        Task<AIPropostaComparacaoResult> CompararPropostasAsync(List<decimal> valoresPropostas, List<string> fornecedores);
        Task<string> GerarParecerPreliminarAsync(string numeroLicitacao, string objeto, decimal valorEstimado);
    }
}
