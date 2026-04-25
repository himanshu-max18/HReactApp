using Microsoft.EntityFrameworkCore;
using HReactApp.Server.Models;

namespace HReactApp.Server.Data
{
    public class AppDBContext : DbContext
    {
        public AppDBContext(DbContextOptions<AppDBContext> options) : base(options)
        {
            
        }

        public DbSet<Person> People { get; set; }

    }
}
