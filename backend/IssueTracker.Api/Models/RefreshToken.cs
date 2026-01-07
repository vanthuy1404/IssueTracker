using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;

namespace IssueTracker.Api.Models
{
    [Table("refresh_tokens")]
    public class RefreshToken
    {
        [Key]
        public Guid id { get; set; }

        [Required]
        public Guid user_id { get; set; }

        public bool is_revoked { get; set; } = false;
        public DateTime expires_at { get; set; }   // ngày hết hạn


        [ForeignKey(nameof(user_id))]
        public virtual User user { get; set; } = null!;
    }
}
