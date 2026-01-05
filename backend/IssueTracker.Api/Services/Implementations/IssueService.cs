using IssueTracker.Api.Data;
using IssueTracker.Api.Models;
using IssueTracker.Api.Services.Interfaces;

namespace IssueTracker.Api.Services.Implementations
{
    public class IssueService : IIssueService
    {
        private readonly AppDbContext _db;

        public IssueService(AppDbContext db)
        {
            _db = db;
        }

        public IEnumerable<object> GetAll()
        {
            return _db.issues
                .OrderByDescending(x => x.created_at)
                .Select(x => new
                {
                    x.id,
                    x.title,
                    x.status,
                    x.created_at
                })
                .ToList();
        }

        public Guid Create(string title, string description, Guid userId)
        {
            var issue = new Issue
            {
                id = Guid.NewGuid(),
                title = title,
                description = description,
                created_by = userId
            };

            _db.issues.Add(issue);
            _db.SaveChanges();

            return issue.id;
        }

        public void UpdateStatus(Guid issueId, string status, Guid adminId)
        {
            var issue = _db.issues.FirstOrDefault(x => x.id == issueId);
            if (issue == null)
                throw new KeyNotFoundException("Issue not found");

            _db.issue_logs.Add(new IssueLog
            {
                id = Guid.NewGuid(),
                issue_id = issue.id,
                action = "status_change",
                old_value = issue.status,
                new_value = status,
                created_by = adminId
            });

            issue.status = status;
            issue.updated_at = DateTime.UtcNow;

            _db.SaveChanges();
        }
    }

}
