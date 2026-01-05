namespace IssueTracker.Api.Services.Interfaces
{
    public interface IAuthService
    {
        string Login(string username, string password);
        void Register(string username, string password);

    }
}
