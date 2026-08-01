using LuftbornEmployeeApp.Api.Models;

namespace LuftbornEmployeeApp.Api.Repositories;

public interface IEmployeeRepository
{
    Task<List<Employee>> GetAllAsync();
    Task<Employee?> GetByIdAsync(int id);
    Task<bool> EmailExistsAsync(string email, int? excludeId = null);
    Task AddAsync(Employee employee);
    void Update(Employee employee);
    void Remove(Employee employee);
    Task SaveChangesAsync();
}
