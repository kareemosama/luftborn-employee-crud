using LuftbornEmployeeApp.Api.DTOs;
using LuftbornEmployeeApp.Api.Models;
using LuftbornEmployeeApp.Api.Repositories;

namespace LuftbornEmployeeApp.Api.Services;

public class EmployeeService : IEmployeeService
{
    private readonly IEmployeeRepository _repository;

    public EmployeeService(IEmployeeRepository repository)
    {
        _repository = repository;
    }

    public async Task<List<EmployeeDto>> GetAllAsync()
    {
        var employees = await _repository.GetAllAsync();
        return employees.Select(ToDto).ToList();
    }

    public async Task<EmployeeDto> GetByIdAsync(int id)
    {
        var employee = await _repository.GetByIdAsync(id) ?? throw new EmployeeNotFoundException(id);
        return ToDto(employee);
    }

    public async Task<EmployeeDto> CreateAsync(CreateEmployeeDto dto)
    {
        if (await _repository.EmailExistsAsync(dto.Email))
        {
            throw new DuplicateEmailException(dto.Email);
        }

        var employee = new Employee
        {
            Name = dto.Name,
            Email = dto.Email,
            Department = dto.Department,
            Role = dto.Role,
            HireDate = dto.HireDate
        };

        await _repository.AddAsync(employee);
        await _repository.SaveChangesAsync();

        return ToDto(employee);
    }

    public async Task<EmployeeDto> UpdateAsync(int id, UpdateEmployeeDto dto)
    {
        var employee = await _repository.GetByIdAsync(id) ?? throw new EmployeeNotFoundException(id);

        if (await _repository.EmailExistsAsync(dto.Email, id))
        {
            throw new DuplicateEmailException(dto.Email);
        }

        employee.Name = dto.Name;
        employee.Email = dto.Email;
        employee.Department = dto.Department;
        employee.Role = dto.Role;
        employee.HireDate = dto.HireDate;

        _repository.Update(employee);
        await _repository.SaveChangesAsync();

        return ToDto(employee);
    }

    public async Task DeleteAsync(int id)
    {
        var employee = await _repository.GetByIdAsync(id) ?? throw new EmployeeNotFoundException(id);

        _repository.Remove(employee);
        await _repository.SaveChangesAsync();
    }

    private static EmployeeDto ToDto(Employee employee) => new()
    {
        Id = employee.Id,
        Name = employee.Name,
        Email = employee.Email,
        Department = employee.Department,
        Role = employee.Role,
        HireDate = employee.HireDate
    };
}
