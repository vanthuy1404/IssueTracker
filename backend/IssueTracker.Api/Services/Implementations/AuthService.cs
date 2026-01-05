using IssueTracker.Api.Data;
using IssueTracker.Api.Models;
using IssueTracker.Api.Services.Interfaces;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace IssueTracker.Api.Services.Implementations
{
    public class AuthService : IAuthService
    {
        private readonly AppDbContext _db;
        private readonly IConfiguration _config;

        public AuthService(AppDbContext db, IConfiguration config)
        {
            _db = db;
            _config = config;
        }

        public string Login(string username, string password)
        {
            var user = _db.users.FirstOrDefault(x => x.username == username && x.is_active);
            if (user == null || !BCrypt.Net.BCrypt.Verify(password, user.password_hash))
                throw new UnauthorizedAccessException("Invalid credentials");

            var claims = new[]
            {
            new Claim(ClaimTypes.NameIdentifier, user.id.ToString()),
            new Claim(ClaimTypes.Name, user.username),
            new Claim(ClaimTypes.Role, user.role)
        };

            var key = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(_config["Jwt:Key"]!)
            );

            var token = new JwtSecurityToken(
                claims: claims,
                expires: DateTime.UtcNow.AddHours(8),
                signingCredentials: new SigningCredentials(key, SecurityAlgorithms.HmacSha256)
            );

            return new JwtSecurityTokenHandler().WriteToken(token);

        }
        public void Register(string username, string password)
        {
            // 1️⃣ Validate input
            if (string.IsNullOrWhiteSpace(username))
                throw new ArgumentException("Username is required");

            if (string.IsNullOrWhiteSpace(password))
                throw new ArgumentException("Password is required");

            if (password.Length < 6)
                throw new ArgumentException("Password must be at least 6 characters");

            // 2️⃣ Normalize username
            var normalizedUsername = username.Trim().ToLower();

            // 3️⃣ Check duplicate
            var exists = _db.users.Any(x => x.username == normalizedUsername);
            if (exists)
                throw new InvalidOperationException("Username already exists");

            // 4️⃣ Create user
            var user = new User
            {
                id = Guid.NewGuid(),
                username = normalizedUsername,
                password_hash = BCrypt.Net.BCrypt.HashPassword(password),
                role = "user",
                is_active = true,
                created_at = DateTime.UtcNow
            };

            _db.users.Add(user);
            _db.SaveChanges();
        }
    }
}
