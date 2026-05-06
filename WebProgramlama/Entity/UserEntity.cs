namespace WebProgramlama.Entity
{
    public class UserEntity
    {
        public int Id { get; set; }

        public string Name { get; set; } = string.Empty;

        public int Age { get; set; }

        public string Email { get; set; } = string.Empty;

        public ICollection<OrderEntity> Orders { get; set; } = new List<OrderEntity>();
    }
}