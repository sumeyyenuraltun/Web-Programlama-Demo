using System.ComponentModel.DataAnnotations;

namespace WebProgramlama.Entity
{
    public class CategoryEntity
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string Name { get; set; }
    }
}
