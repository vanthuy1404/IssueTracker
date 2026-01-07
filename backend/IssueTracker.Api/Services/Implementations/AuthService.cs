using IssueTracker.Api.Data;
using IssueTracker.Api.Models;
using IssueTracker.Api.Services.Interfaces;

namespace IssueTracker.Api.Services.Implementations
{
    public class AuthService : IAuthService
    {
        private readonly AppDbContext _db;
        private readonly IAccessTokenService _accessTokenService;
        private readonly IHttpContextAccessor _http;

        public AuthService(
            AppDbContext db,
            IAccessTokenService accessTokenService,
            IHttpContextAccessor http)
        {
            _db = db;
            _accessTokenService = accessTokenService;
            _http = http;
        }

        public string Login(string username, string password)
        {
            var user = _db.users.FirstOrDefault(x => x.username == username && x.is_active);
            if (user == null || !BCrypt.Net.BCrypt.Verify(password, user.password_hash))
                throw new UnauthorizedAccessException("Invalid credentials");

            var refreshTokenId = Guid.NewGuid();

            _db.refresh_tokens.Add(new RefreshToken
            {
                id = refreshTokenId,
                user_id = user.id,
                is_revoked = false,
                expires_at = DateTime.UtcNow.AddDays(7)
            });

            _db.SaveChanges();

            _http.HttpContext!.Response.Cookies.Append(
                "refresh_token",
                refreshTokenId.ToString(),
                new CookieOptions
                {
                    HttpOnly = true,
                    Secure = true,
                    SameSite = SameSiteMode.Lax,
                    Path = "/api/auth/refresh"
                }
            );

            return _accessTokenService.GenerateAccessToken(user);
        }

        public string RefreshAccessToken()
        {
            var token = _http.HttpContext!.Request.Cookies["refresh_token"];
            if (!Guid.TryParse(token, out var refreshTokenId))
                throw new UnauthorizedAccessException("Invalid refresh token");

            var rt = _db.refresh_tokens.FirstOrDefault(x =>
                x.id == refreshTokenId &&
                !x.is_revoked &&
                x.expires_at > DateTime.UtcNow
            );

            if (rt == null)
                throw new UnauthorizedAccessException("Refresh token expired or revoked");

            var user = _db.users.FirstOrDefault(x => x.id == rt.user_id && x.is_active);
            if (user == null)
                throw new UnauthorizedAccessException("User inactive");

            return _accessTokenService.GenerateAccessToken(user);
        }

        public void Logout()
        {
            var token = _http.HttpContext!.Request.Cookies["refresh_token"];
            if (Guid.TryParse(token, out var tokenId))
            {
                var rt = _db.refresh_tokens.FirstOrDefault(x => x.id == tokenId);
                if (rt != null)
                {
                    rt.is_revoked = true;
                    _db.SaveChanges();
                }
            }

            _http.HttpContext!.Response.Cookies.Delete("refresh_token", new CookieOptions
            {
                Path = "/api/auth/refresh",
                Secure = true
            });
            _http.HttpContext!.Response.Cookies.Delete("access_token", new CookieOptions
            {
                Path = "/",
                Secure = true
            });

        }

        public void Register(string username, string password)
        {
            if (string.IsNullOrWhiteSpace(username))
                throw new ArgumentException("Username is required");
            if (string.IsNullOrWhiteSpace(password))
                throw new ArgumentException("Password is required");
            if (password.Length < 6)
                throw new ArgumentException("Password must be at least 6 characters");

            var normalizedUsername = username.Trim().ToLower();
            if (_db.users.Any(x => x.username == normalizedUsername))
                throw new InvalidOperationException("Username already exists");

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
