using Microsoft.AspNetCore.Mvc;

namespace SIGEL.Web.Controllers.Api
{
    [ApiController]
    [Route("api/[controller]")]
    public class DashboardApiController : ControllerBase
    {
        [HttpGet("summary")]
        public IActionResult GetSummary()
        {
            var summary = new
            {
                TotalLicitacoes = 48,
                LicitacoesAtivas = 18,
                LicitacoesEncerradas = 24,
                LicitacoesCanceladas = 6,
                ContratosAtivos = 32,
                ContratosEncerrados = 14,
                ComprasRealizadas = 142,
                ComprasPendentes = 19,
                ValorContratado = 14850000.00m,
                ValorPago = 9420000.00m,
                ValorPendente = 5430000.00m,
                EntregasPendentes = 11,
                EntregasConcluidas = 128,
                FornecedoresAtivos = 86,
                EconomiaObtida = 1680000.00m,
                MaiorContrato = 3200000.00m,
                MaiorFornecedor = "TechCorp Soluções em TI Ltda",
                LicitacoesPorModalidade = new Dictionary<string, int>
                {
                    { "Pregão Eletrônico", 28 },
                    { "Concorrência", 10 },
                    { "Dispensa de Licitação", 6 },
                    { "Inexigibilidade", 4 }
                },
                PagamentosPorMetodo = new Dictionary<string, int>
                {
                    { "PIX", 64 },
                    { "TED", 42 },
                    { "Boleto", 22 },
                    { "Ordem Bancária", 14 }
                },
                ComprasPorCategoria = new Dictionary<string, decimal>
                {
                    { "Tecnologia & Software", 5200000.00m },
                    { "Infraestrutura & Obras", 4100000.00m },
                    { "Serviços Terceirizados", 3400000.00m },
                    { "Insumos & Material de Escritório", 2150000.00m }
                }
            };

            return Ok(summary);
        }
    }
}
