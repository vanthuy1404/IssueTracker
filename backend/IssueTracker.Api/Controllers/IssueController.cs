using IssueTracker.Api.Data;
using IssueTracker.Api.DTOs;
using IssueTracker.Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace IssueTracker.Api.Controllers
{
    [ApiController]
    [Route("api/issues")]
    [Authorize]
    public class IssueController : ControllerBase
    {
        private readonly AppDbContext _db;

        public IssueController(AppDbContext db)
        {
            _db = db;
        }

        [HttpGet]
        public IActionResult GetAll()
        {
            var data = _db.issues
                .OrderByDescending(x => x.created_at)
                .Select(x => new
                {
                    x.id,
                    x.title,
                    x.status,
                    x.created_at
                });

            return Ok(data);
        }

        [HttpPost]
        public IActionResult Create(IssueCreateDto dto)
        {
            var userId = Guid.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            var issue = new Issue
            {
                id = Guid.NewGuid(),
                title = dto.title,
                description = dto.description,
                created_by = userId
            };

            _db.issues.Add(issue);
            _db.SaveChanges();

            return Ok(issue.id);
        }
        [HttpPut("{id}/status")]
        [Authorize(Roles = "admin")]
        public IActionResult UpdateStatus(Guid id, IssueStatusUpdateDto dto)
        {
            var issue = _db.issues.FirstOrDefault(x => x.id == id);
            if (issue == null) return NotFound();

            var userId = Guid.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            _db.issue_logs.Add(new IssueLog
            {
                id = Guid.NewGuid(),
                issue_id = issue.id,
                action = "status_change",
                old_value = issue.status,
                new_value = dto.status,
                created_by = userId
            });

            issue.status = dto.status;
            issue.updated_at = DateTime.UtcNow;

            _db.SaveChanges();
            return Ok();
        }
    }
}
