using IssueTracker.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace IssueTracker.Api.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<User> users => Set<User>();
        public DbSet<Issue> issues => Set<Issue>();
        public DbSet<IssueLog> issue_logs => Set<IssueLog>();
        public DbSet<IssueComment> issue_comments => Set<IssueComment>();
        public DbSet<RefreshToken> refresh_tokens => Set<RefreshToken>();
        

        protected override void OnModelCreating(ModelBuilder b)
        {
            b.Entity<User>().HasIndex(x => x.username).IsUnique();
            b.Entity<Issue>().HasIndex(x => x.status);
            b.Entity<Issue>().HasIndex(x => x.created_by);
            b.Entity<IssueLog>().HasIndex(x => x.issue_id);
            b.Entity<RefreshToken>().HasIndex(x => x.user_id);
        }
    }
}
