namespace WebProgramlama.Model
{
    public class Order
    {
        public int UserId { get; set; }
        public int ProductId { get; set; }
        public int Quantity { get; set; }
        public decimal TotalPrice { get; set; }
        public string? OrderDateFormatted { get; set; }
    }
}
