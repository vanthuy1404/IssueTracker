using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;

namespace IssueTracker.Api.Models
{
    [Table("users")]
    public class User
    {
        [Key][Column(TypeName = "char(36)")] public Guid id { get; set; }
        [Required, MaxLength(100)] public string username { get; set; } = null!;
        [Required] public string password_hash { get; set; } = null!;
        [Required] public string role { get; set; } = "user";
        public bool is_active { get; set; } = true;
        public DateTime created_at { get; set; } = DateTime.UtcNow;
        public ICollection<Issue> issues { get; set; } = new List<Issue>();
    }
}
