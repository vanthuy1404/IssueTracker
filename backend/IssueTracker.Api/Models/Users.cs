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
        [Required] public string role { get; set; } = "user"; // user, admin
        public string? gender { get; set; } // male, female
        public string? full_name {get;set;}
        public string? email { get; set; }
        public string? phone_number { get; set; }
        public string? address { get; set; }
        public string? avatar_url { get; set; }
        public bool is_active { get; set; } = true;
        public DateTime created_at { get; set; } = DateTime.UtcNow;
        public ICollection<Issue> issues { get; set; } = new List<Issue>();
    }
}
