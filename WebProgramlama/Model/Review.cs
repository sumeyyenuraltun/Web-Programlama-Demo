namespace WebProgramlama.Model
{
    public class Review
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public string? UserName { get; set; }
        public int ProductId { get; set; }
        public string? ProductName { get; set; }
        public int Rating { get; set; }
        public string? Comment { get; set; }
        public string? CreatedAtFormatted { get; set; }
    }
}
