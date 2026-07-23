using Microsoft.EntityFrameworkCore;
using SIGEL.Domain.Entities;

namespace SIGEL.Infrastructure.Persistence
{
    public class SigelDbContext : DbContext
    {
        public SigelDbContext(DbContextOptions<SigelDbContext> options) : base(options)
        {
        }

        public DbSet<Licitacao> Licitacoes { get; set; } = null!;
        public DbSet<Compra> Compras { get; set; } = null!;
        public DbSet<Contrato> Contratos { get; set; } = null!;
        public DbSet<Fornecedor> Fornecedores { get; set; } = null!;
        public DbSet<Pagamento> Pagamentos { get; set; } = null!;
        public DbSet<Patrimonio> Patrimonios { get; set; } = null!;
        public DbSet<EstoqueItem> EstoqueItens { get; set; } = null!;
        public DbSet<Usuario> Usuarios { get; set; } = null!;
        public DbSet<AuditLog> AuditLogs { get; set; } = null!;

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Global Query Filters for Soft Delete
            modelBuilder.Entity<Licitacao>().HasQueryFilter(x => !x.IsDeleted);
            modelBuilder.Entity<Compra>().HasQueryFilter(x => !x.IsDeleted);
            modelBuilder.Entity<Contrato>().HasQueryFilter(x => !x.IsDeleted);
            modelBuilder.Entity<Fornecedor>().HasQueryFilter(x => !x.IsDeleted);
            modelBuilder.Entity<Pagamento>().HasQueryFilter(x => !x.IsDeleted);
            modelBuilder.Entity<Patrimonio>().HasQueryFilter(x => !x.IsDeleted);
            modelBuilder.Entity<EstoqueItem>().HasQueryFilter(x => !x.IsDeleted);
            modelBuilder.Entity<Usuario>().HasQueryFilter(x => !x.IsDeleted);

            // Precision for Currency Values
            foreach (var property in modelBuilder.Model.GetEntityTypes()
                .SelectMany(t => t.GetProperties())
                .Where(p => p.ClrType == typeof(decimal) || p.ClrType == typeof(decimal?)))
            {
                property.SetColumnType("decimal(18,2)");
            }
        }
    }
}
