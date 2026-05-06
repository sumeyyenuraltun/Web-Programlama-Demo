using Microsoft.AspNetCore.Mvc;
using WebProgramlama.Model;
using WebProgramlama.Services;

namespace WebProgramlama.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProductController : ControllerBase
    {
        private readonly ProductService _service;

        // Constructor üzerinden ProductService'i enjekte ediyoruz
        public ProductController(ProductService service)
        {
            _service = service;
        }

        // Yeni ürün ekleme endpoint'i
        [HttpPost]
        public IActionResult Add(Product product)
        {
            _service.AddProduct(product);
            return Ok("Product added successfully");
        }

        // Tüm ürünleri getirme endpoint'i
        [HttpGet]
        public IActionResult GetAll()
        {
            var products = _service.GetAll();
            return Ok(products);
        }
    }
}