using Microsoft.AspNetCore.Mvc;
using WebProgramlama.Model;
using WebProgramlama.Services;

namespace WebProgramlama.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class OrderController : ControllerBase
    {
        private readonly OrderService _service;

        public OrderController(OrderService service)
        {
            _service = service;
        }

        [HttpPost]
        public IActionResult CreateOrder(Order order)
        {
            try
            {
                _service.AddOrder(order);
                return Ok("Sipariş başarıyla oluşturuldu.");
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet]
        public IActionResult GetAll()
        {
            var orders = _service.GetAllOrders();
            return Ok(orders);
        }

        [HttpGet("n-plus-one-demo")]
        public IActionResult GetNPlusOneDemo()
        {
            var result = _service.GetOrdersWithNPlusOneDemo();
            return Ok(result);
        }

        [HttpGet("optimized-demo")]
        public IActionResult GetOptimizedDemo()
        {
            var result = _service.GetOrdersOptimizedDemo();
            return Ok(result);
        }
        [HttpGet("unsafe")]
        public IActionResult GetUnsafe([FromQuery] string productName)
        {
            return Ok(_service.GetOrdersUnsafe(productName));
        }

        [HttpGet("safe")]
        public IActionResult GetSafe([FromQuery] string productName)
        {
            return Ok(_service.GetOrdersSafe(productName));
        }
    }
}