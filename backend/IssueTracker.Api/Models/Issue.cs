using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;

namespace IssueTracker.Api.Models
{
    [Table("issues")]
    public class Issue
    {
        [Key][Column(TypeName = "char(36)")] public Guid id { get; set; }
        [Required, MaxLength(255)] public string title { get; set; } = null!;
        [Required] public string description { get; set; } = null!;
        public int type { get; set; } // 1-bug, 2-task, 3-notification
        public int priority { get; set; } // 1- high , 2 - medium, 3 - low
        [Required] public string status { get; set; } = "open"; // open, resolving, done, close
        [Column(TypeName = "char(36)")] public Guid created_by { get; set; } // fk id user
        public DateTime created_at { get; set; } = DateTime.UtcNow;
        public DateTime? updated_at { get; set; }
        public User user { get; set; } = null!;
        public ICollection<IssueLog> logs { get; set; } = new List<IssueLog>();
        public ICollection<IssueComment> comments { get; set; } = new List<IssueComment>();

    }
}
