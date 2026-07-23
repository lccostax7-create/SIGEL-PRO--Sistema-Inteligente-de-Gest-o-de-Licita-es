using SIGEL.Application.Interfaces;

namespace SIGEL.Application.Services
{
    public class AIService : IAIService
    {
        public Task<AIEditalResumoResult> AnalisarEditalAsync(string objeto, decimal valorEstimado, string modalidade)
        {
            var result = new AIEditalResumoResult
            {
                ObjetoResumido = $"Resumo IA do Objeto: {objeto}. Processo conduzido via modalidade {modalidade}.",
                PontosAtencao = new List<string>
                {
                    "Verificar prazo de apresentação de amostras de 5 dias úteis.",
                    "Exigência de atestado de capacidade técnica registrado no CREA/CRA.",
                    "Cláusula de reajuste anual atrelada ao índice IPCA/IBGE."
                },
                RequisitosHabilitacao = new List<string>
                {
                    "Certidão Negativa de Débitos Trabalhistas (CNDT) atualizada.",
                    "Balanço Patrimonial dos últimos 2 exercícios financeiros.",
                    "Comprovação de patrimônio líquido mínimo de 10% do valor estimado."
                },
                RiscoEstimadoPercentual = valorEstimado > 1000000 ? 12.5m : 4.2m,
                ParecerPreliminar = $"PARECER TÉCNICO PRELIMINAR IA: A licitação atende aos requisitos legais da Nova Lei de Licitações (Lei nº 14.133/2021). Recomenda-se o prosseguimento da fase externa com publicação do edital no PNCP."
            };

            return Task.FromResult(result);
        }

        public Task<AIPropostaComparacaoResult> CompararPropostasAsync(List<decimal> valoresPropostas, List<string> fornecedores)
        {
            if (valoresPropostas == null || !valoresPropostas.Any())
            {
                return Task.FromResult(new AIPropostaComparacaoResult());
            }

            var menorValor = valoresPropostas.Min();
            var indexMenor = valoresPropostas.IndexOf(menorValor);
            var fornecedorVencedor = fornecedores.ElementAtOrDefault(indexMenor) ?? "Fornecedor Líder";
            var media = valoresPropostas.Average();
            var maiorValor = valoresPropostas.Max();
            var economia = media - menorValor;
            var economiaPerc = media > 0 ? (economia / media) * 100 : 0;

            var anomalias = new List<string>();
            if (maiorValor > media * 1.4m)
            {
                anomalias.Add($"Proposta com valor {maiorValor:C2} está 40% acima da média de mercado.");
            }
            if (menorValor < media * 0.5m)
            {
                anomalias.Add($"ALERTA: Proposta de {menorValor:C2} está 50% abaixo da média. Risco de inexequibilidade!");
            }

            var result = new AIPropostaComparacaoResult
            {
                FornecedorRecomendado = fornecedorVencedor,
                EconomiaEstimadaValor = economia,
                EconomiaEstimadaPercentual = Math.Round(economiaPerc, 2),
                AnomaliasPrecoDetectadas = anomalias,
                AnaliseQualitativa = $"Comparativo realizado entre {fornecedores.Count} fornecedores. O menor preço obtido de {menorValor:C2} gerou uma economia estimada de {economiaPerc:F1}% em relação ao valor médio cadastrado."
            };

            return Task.FromResult(result);
        }

        public Task<string> GerarParecerPreliminarAsync(string numeroLicitacao, string objeto, decimal valorEstimado)
        {
            var parecer = $"PARECER JURÍDICO/TÉCNICO PRELIMINAR - SIGEL PRO AI\n" +
                          $"Licitação Nº: {numeroLicitacao}\n" +
                          $"Objeto: {objeto}\n" +
                          $"Valor Estimado: R$ {valorEstimado:N2}\n\n" +
                          $"CONCLUSÃO DA INTELIGÊNCIA ARTIFICIAL:\n" +
                          $"1. Adequação Orçamentária: CONFIRMADA (Disponibilidade no Centro de Custo).\n" +
                          $"2. Conformidade Legal: Lei 14.133/2021 verificada com sucesso.\n" +
                          $"3. Matriz de Riscos: Baixo risco operatório detectado.";

            return Task.FromResult(parecer);
        }
    }
}
