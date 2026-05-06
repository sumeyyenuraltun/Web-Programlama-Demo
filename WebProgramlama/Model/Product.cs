namespace WebProgramlama.Model
{
    public class Product
    {
        public int Id { get; set; }

        public string ProductName { get; set; } = string.Empty;

        public string? Category { get; set; }

        public decimal Price { get; set; }

        public int Stock { get; set; }
    }
}