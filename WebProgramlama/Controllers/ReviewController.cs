using Microsoft.AspNetCore.Mvc;
using WebProgramlama.Model;
using WebProgramlama.Services;

namespace WebProgramlama.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ReviewController : ControllerBase
    {
        private readonly ReviewService _reviewService;

        public ReviewController(ReviewService reviewService)
        {
            _reviewService = reviewService;
        }

        [HttpPost]
        public IActionResult Add([FromBody] Review review)
        {
            _reviewService.AddReview(review);
            return Ok("Yorum eklendi.");
        }

        [HttpGet]
        public IActionResult GetAll()
        {
            return Ok(_reviewService.GetAllReviews());
        }
    }
}