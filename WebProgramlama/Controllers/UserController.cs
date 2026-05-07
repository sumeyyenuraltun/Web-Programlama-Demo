using Microsoft.AspNetCore.Mvc;
using WebProgramlama.Model;
using WebProgramlama.Services;

namespace WebProgramlama.Controllers
{
    
    [ApiController]
    [Route("api/[controller]")]
    public class UserController : ControllerBase
    {
        private readonly UserService _service;

        public UserController(UserService service)
        {
            _service = service;
        }

        [HttpPost]
        public IActionResult Add(User user)
        {
            _service.AddUser(user);
            return Ok("User added");
        }

        [HttpGet]
        public IActionResult GetAll()
        {
            var users = _service.GetAll();
            return Ok(users);
        }

        [HttpGet("sql-injection-demo")]
        public IActionResult SqlInjectionDemo([FromQuery] string email)
        {
            var result = _service.SqlInjectionDemo(email);
            return Ok(result);
        }
    }
}
