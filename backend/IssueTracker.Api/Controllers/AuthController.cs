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
                var accessToken = _authService.Login(req.username, req.password);
                return Ok(new
                {
                    access_token = accessToken
                });
            }
            catch (UnauthorizedAccessException ex)
            {
                return Unauthorized(new { message = ex.Message });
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
        [HttpPost("logout")]
        public IActionResult Logout()
        {
            _authService.Logout();
            return Ok(new { message = "Logout successful" });
        }
    }

}
