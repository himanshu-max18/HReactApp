using System.ComponentModel.DataAnnotations;

namespace HReactApp.Server.Models
{
    public class Person
    {
        public int Id { get; set; }

        [Required]
        [MaxLength(30)]
        public string? FirstName { get; set; }

        [Required]
        [MaxLength(30)]
        public string? lastName { get; set; }
    }
}
