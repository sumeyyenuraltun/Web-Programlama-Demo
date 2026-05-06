namespace WebProgramlama.Entity
{
    public class OrderEntity
    {
        public int Id { get; set; }
        public DateTime OrderDate { get; set; } = DateTime.Now;
        public int UserId { get; set; }
        public int ProductId { get; set; } 
        public int Quantity { get; set; } 
        public decimal TotalPrice { get; set; }
    }
}
