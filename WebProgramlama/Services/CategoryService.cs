using Microsoft.EntityFrameworkCore;
using WebProgramlama.Entity;
using WebProgramlama.Mapper;
using WebProgramlama.Model;

namespace WebProgramlama.Services
{
    public class CategoryService
    {
        private readonly DemoDbContext _context;

        public CategoryService(DemoDbContext context)
        {
            _context = context;
        }

        public void AddCategory(Category categoryModel)
        {
            var entity = new CategoryEntity
            {
                Name = categoryModel.Name
            };

            _context.Categories.Add(entity);
            _context.SaveChanges();
        }

        public List<Category> GetAllCategories()
        {
            return _context.Categories
                .AsNoTracking()
                .Select(c => new Category
                {
                    Id = c.Id,
                    Name = c.Name
                })
                .ToList();
        }
    }
}