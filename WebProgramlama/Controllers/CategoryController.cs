using Microsoft.AspNetCore.Mvc;
using WebProgramlama.Mapper;
using WebProgramlama.Model;
using WebProgramlama.Services;

namespace WebProgramlama.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CategoryController : ControllerBase
    {
        private readonly CategoryService _categoryService;

        public CategoryController(CategoryService categoryService)
        {
            _categoryService = categoryService;
        }

        [HttpPost]
        public IActionResult Add([FromBody] Category category)
        {
            _categoryService.AddCategory(category);
            return Ok("Kategori eklendi.");
        }

        [HttpGet]
        public IActionResult GetAll()
        {
            return Ok(_categoryService.GetAllCategories());
        }
    }
}