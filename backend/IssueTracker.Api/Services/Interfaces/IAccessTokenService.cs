using IssueTracker.Api.Models;

namespace IssueTracker.Api.Services.Interfaces
{
    public interface IAccessTokenService
    {
        public string GenerateAccessToken(User user);
    }
}
