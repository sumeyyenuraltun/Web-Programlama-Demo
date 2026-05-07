using Microsoft.EntityFrameworkCore;
using WebProgramlama.Entity;
using WebProgramlama.Model;

namespace WebProgramlama.Services
{
    public class ReviewService
    {
        private readonly DemoDbContext _context;

        public ReviewService(DemoDbContext context)
        {
            _context = context;
        }

        public void AddReview(Review reviewModel)
        {
            var user = _context.Users.Find(reviewModel.UserId);
            if (user == null)
                throw new Exception("Kullanıcı bulunamadı.");

            var product = _context.Products.Find(reviewModel.ProductId);
            if (product == null)
                throw new Exception("Ürün bulunamadı.");

            var entity = new ReviewEntity
            {
                UserId = reviewModel.UserId,
                ProductId = reviewModel.ProductId,
                Rating = reviewModel.Rating,
                Feedback = reviewModel.Comment,
                CreatedAt = DateTime.Now
            };

            _context.Reviews.Add(entity);
            _context.SaveChanges();
        }

        public List<Review> GetAllReviews()
        {
            return _context.Reviews
                .AsNoTracking()
                .Include(r => r.User)
                .Include(r => r.Product)
                .Select(r => new Review
                {
                    Id = r.Id,
                    UserId = r.UserId,
                    UserName = r.User.Name,
                    ProductId = r.ProductId,
                    ProductName = r.Product.Name,
                    Rating = r.Rating,
                    Comment = r.Feedback,
                    CreatedAtFormatted = r.CreatedAt.ToString("dd.MM.yyyy HH:mm")
                })
                .ToList();
        }
    }
}