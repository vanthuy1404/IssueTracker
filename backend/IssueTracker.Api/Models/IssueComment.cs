using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace IssueTracker.Api.Models
{
    [Table("issue_comments")]
    public class IssueComment
    {
        [Key]
        [Column(TypeName = "char(36)")]
        public Guid id { get; set; }

        [Required]
        [Column(TypeName = "char(36)")]
        public Guid issue_id { get; set; }

        [Required]
        [Column(TypeName = "char(36)")]
        public Guid user_id { get; set; }

        [Required]
        public string content { get; set; } = null!;

        public DateTime created_at { get; set; } = DateTime.UtcNow;
        public DateTime? updated_at { get; set; }

        [ForeignKey(nameof(issue_id))]
        public virtual Issue issue { get; set; } = null!;

        [ForeignKey(nameof(user_id))]
        public virtual User user { get; set; } = null!;
    }
}
