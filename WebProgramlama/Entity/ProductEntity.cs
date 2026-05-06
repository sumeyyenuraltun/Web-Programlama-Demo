namespace WebProgramlama.Entity
{
    public class ProductEntity
    {
        public int Id { get; set; }

        public string Name { get; set; } = string.Empty;

        public string? Category { get; set; }

        public decimal Price { get; set; }

        public int Stock { get; set; }

        public ICollection<OrderEntity> Orders { get; set; } = new List<OrderEntity>();
    }
}