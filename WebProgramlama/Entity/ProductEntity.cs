using System.ComponentModel.DataAnnotations.Schema;

namespace WebProgramlama.Entity
{
    public class ProductEntity
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;

        public int CategoryId { get; set; }

        [ForeignKey("CategoryId")]
        public CategoryEntity Category { get; set; }

        public decimal Price { get; set; }
        public int Stock { get; set; }
        public ICollection<OrderEntity> Orders { get; set; } = new List<OrderEntity>();
        public ICollection<ReviewEntity> Reviews { get; set; } = new List<ReviewEntity>();
    }
}