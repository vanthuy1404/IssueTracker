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
        [Required] public string status { get; set; } = "open";
        [Column(TypeName = "char(36)")] public Guid created_by { get; set; }
        public DateTime created_at { get; set; } = DateTime.UtcNow;
        public DateTime? updated_at { get; set; }
        public User user { get; set; } = null!;
        public ICollection<IssueLog> logs { get; set; } = new List<IssueLog>();
    }
}
