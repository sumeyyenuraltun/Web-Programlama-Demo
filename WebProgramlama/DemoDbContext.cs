using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using WebProgramlama.Entity;

namespace WebProgramlama
{
    

    public class DemoDbContext : DbContext
    {
        public DbSet<UserEntity> Users { get; set; }
        public DbSet<ProductEntity> Products { get; set; }
        public DbSet<OrderEntity> Orders { get; set; }
        public DemoDbContext(DbContextOptions<DemoDbContext> options)
            : base(options)
        {
        }
    }
}
