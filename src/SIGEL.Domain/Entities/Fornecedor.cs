using SIGEL.Domain.Common;

namespace SIGEL.Domain.Entities
{
    public class Fornecedor : Entity
    {
        public string RazaoSocial { get; set; } = string.Empty;
        public string NomeFantasia { get; set; } = string.Empty;
        public string CNPJ { get; set; } = string.Empty;
        public string InscricaoEstadual { get; set; } = string.Empty;
        public string InscricaoMunicipal { get; set; } = string.Empty;
        public string CNAE { get; set; } = string.Empty;

        public string RepresentanteNome { get; set; } = string.Empty;
        public string RepresentanteCPF { get; set; } = string.Empty;
        public string Telefone { get; set; } = string.Empty;
        public string WhatsApp { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Website { get; set; } = string.Empty;

        public string Banco { get; set; } = string.Empty;
        public string Agencia { get; set; } = string.Empty;
        public string Conta { get; set; } = string.Empty;
        public string ChavePIX { get; set; } = string.Empty;

        public string Endereco { get; set; } = string.Empty;
        public string Cidade { get; set; } = string.Empty;
        public string Estado { get; set; } = string.Empty;
        public string CEP { get; set; } = string.Empty;
        public string Pais { get; set; } = "Brasil";

        public double AvaliacaoNota { get; set; } = 5.0; // 1 a 5 estrelas
        public string Situacao { get; set; } = "Ativo"; // Ativo, Inativo, Bloqueado, Suspenso
        public string? HistoricoObservacoes { get; set; }
    }
}
