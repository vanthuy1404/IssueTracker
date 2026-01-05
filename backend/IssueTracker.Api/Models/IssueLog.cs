using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;

namespace IssueTracker.Api.Models
{
    [Table("issue_logs")]
    public class IssueLog
    {
        [Key][Column(TypeName = "char(36)")] public Guid id { get; set; }
        [Column(TypeName = "char(36)")] public Guid issue_id { get; set; }
        [Required] public string action { get; set; } = null!;
        public string? old_value { get; set; }
        public string? new_value { get; set; }
        [Column(TypeName = "char(36)")] public Guid created_by { get; set; }
        public DateTime created_at { get; set; } = DateTime.UtcNow;
        public Issue issue { get; set; } = null!;
        public User user { get; set; } = null!;
    }
}
