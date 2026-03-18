using System.ComponentModel.DataAnnotations;

namespace FullstackApp.Models;

public class Movie
{
    [Key]
    public int Id { get; set; }

    [Required]
    [StringLength(100)]
    public string Title { get; set; } = string.Empty;

    [Required]
    public string Director { get; set; } = string.Empty;

    public int ReleaseYear { get; set; }

    public string Genre { get; set; } = string.Empty;

    public bool IsWatched { get; set; } = false;

    public DateTime CreatedAt { get; set; } = DateTime.Now;
}