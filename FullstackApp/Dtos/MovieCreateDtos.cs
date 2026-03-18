
using System.ComponentModel.DataAnnotations;

namespace FullstackApp.Dtos; 

public class MovieCreateDto
{
    [Required]
    public string Title { get; set; } = null!;
    public string Director { get; set; } = null!;
    public int ReleaseYear { get; set; }
    public string Genre { get; set; } = null!;
}