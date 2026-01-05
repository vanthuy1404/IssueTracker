namespace IssueTracker.Api.DTOs
{
    public class IssueCreateDto
    {
        public Guid id { get; set; }
        public string title { get; set; } = "";
        public string description { get; set; } = "";
        public Guid created_by { get; set; }
    }
}
