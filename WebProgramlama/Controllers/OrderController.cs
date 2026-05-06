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
            _service.AddOrder(order);
            return Ok("Sipariş başarıyla oluşturuldu.");
        }

        [HttpGet]
        public IActionResult GetAll()
        {
            var orders = _service.GetAllOrders();
            return Ok(orders);
        }
    }
}