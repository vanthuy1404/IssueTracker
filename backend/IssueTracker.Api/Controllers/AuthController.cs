using IssueTracker.Api.DTOs;
using IssueTracker.Api.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity.Data;
using Microsoft.AspNetCore.Mvc;

namespace IssueTracker.Api.Controllers
{
    [ApiController]
    [Route("api/auth")]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;

        public AuthController(IAuthService authService)
        {
            _authService = authService;
        }

        [HttpPost("login")]
        public IActionResult Login(LoginRequestDTO req)
        {
            try
            {
                var token = _authService.Login(req.username, req.password);

                Response.Cookies.Append(
                    "access_token",
                    token,
                    new CookieOptions
                    {
                        HttpOnly = true,
                        Secure = false, 
                        SameSite = SameSiteMode.Lax, 
                        Path = "/",
                        Expires = DateTimeOffset.UtcNow.AddHours(8)
                    }
                );
                return Ok(new { message = "Login successful" });
            }
            catch (UnauthorizedAccessException ex)
            {
                return Unauthorized(ex.Message);
            }
        }
        [AllowAnonymous]
        [HttpPost("register")]
        public IActionResult Register(RegisterRequestDTO req)
        {
            try
            {
                _authService.Register(req.username, req.password);
                return Ok(new { message = "Register successful" });
            }
            catch (ArgumentException ex)
            {
                return BadRequest(ex.Message);
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }

}
