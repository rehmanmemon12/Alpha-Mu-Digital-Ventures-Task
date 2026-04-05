using System.ComponentModel.DataAnnotations;

namespace VehicleApi.Models;

public class Vehicle
{
    public int Id { get; set; }

    [Required(ErrorMessage = "Make is required.")]
    [StringLength(50, ErrorMessage = "Make must not exceed 50 characters.")]
    public string Make { get; set; } = string.Empty;

    [Required(ErrorMessage = "Model is required.")]
    [StringLength(50, ErrorMessage = "Model must not exceed 50 characters.")]
    public string Model { get; set; } = string.Empty;

    [Required(ErrorMessage = "Year is required.")]
    [Range(1886, 2100, ErrorMessage = "Year must be between 1886 and 2100.")]
    public int Year { get; set; }
}
