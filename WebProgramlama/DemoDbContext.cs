using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using WebProgramlama.Entity;

namespace WebProgramlama
{
    

    public class DemoDbContext : DbContext
    {
        public DbSet<UserEntity> Users { get; set; }

        public DemoDbContext(DbContextOptions<DemoDbContext> options)
            : base(options)
        {
        }
    }
}
