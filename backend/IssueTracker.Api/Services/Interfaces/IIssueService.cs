namespace IssueTracker.Api.Services.Interfaces
{
    public interface IIssueService
    {
        IEnumerable<object> GetAll();
        Guid Create(string title, string description, Guid userId);
        void UpdateStatus(Guid issueId, string status, Guid adminId);
    }
}
