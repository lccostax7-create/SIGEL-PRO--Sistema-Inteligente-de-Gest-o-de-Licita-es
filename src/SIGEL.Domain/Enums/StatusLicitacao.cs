namespace SIGEL.Domain.Enums
{
    public enum StatusLicitacao
    {
        Planejamento = 1,
        PesquisaDeMercado = 2,
        Publicada = 3,
        Proposta = 4,
        EmJulgamento = 5,
        Homologada = 6,
        Contratada = 7,
        EmExecucao = 8,
        PagamentoPendente = 9,
        PagamentoRealizado = 10,
        EntregaPendente = 11,
        Entregue = 12,
        Finalizada = 13,
        Cancelada = 14,
        Arquivada = 15
    }

    public enum ModalidadeLicitacao
    {
        PregãoEletrônico = 1,
        Concorrência = 2,
        DiálogoCompetitivo = 3,
        Concurso = 4,
        Leilão = 5,
        DispensaDeLicitação = 6,
        Inexigibilidade = 7
    }

    public enum MetodoPagamento
    {
        PIX = 1,
        TED = 2,
        DOC = 3,
        Transferencia = 4,
        Cartao = 5,
        Boleto = 6,
        Cheque = 7,
        Deposito = 8,
        OrdemBancaria = 9,
        Dinheiro = 10,
        Outro = 11
    }

    public enum PerfilUsuario
    {
        Administrador = 1,
        Diretoria = 2,
        Gerente = 3,
        Comprador = 4,
        Financeiro = 5,
        Fiscal = 6,
        Gestor = 7,
        Almoxarifado = 8,
        Consulta = 9
    }
}
