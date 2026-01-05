using System.ComponentModel.DataAnnotations;

namespace IssueTracker.Api.DTOs
{
    public class LoginRequestDTO
    {
        [Required]
        public string username { get; set; } = null!;
        [Required]
        public string password { get; set; } = null!;
    }
}
