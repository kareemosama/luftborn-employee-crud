using System.ComponentModel.DataAnnotations;

namespace LuftbornEmployeeApp.Api.DTOs;

public class CreateEmployeeDto
{
    [Required, MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    [Required, EmailAddress, MaxLength(150)]
    public string Email { get; set; } = string.Empty;

    [Required, MaxLength(100)]
    public string Department { get; set; } = string.Empty;

    [Required, MaxLength(100)]
    public string Role { get; set; } = string.Empty;

    [Required]
    public DateOnly HireDate { get; set; }
}
