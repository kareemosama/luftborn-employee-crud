using LuftbornEmployeeApp.Api.Data;
using LuftbornEmployeeApp.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace LuftbornEmployeeApp.Api.Repositories;

public class EmployeeRepository : IEmployeeRepository
{
    private readonly AppDbContext _context;

    public EmployeeRepository(AppDbContext context)
    {
        _context = context;
    }

    public Task<List<Employee>> GetAllAsync() =>
        _context.Employees.AsNoTracking().OrderBy(e => e.Name).ToListAsync();

    public Task<Employee?> GetByIdAsync(int id) =>
        _context.Employees.FirstOrDefaultAsync(e => e.Id == id);

    public Task<bool> EmailExistsAsync(string email, int? excludeId = null) =>
        _context.Employees.AnyAsync(e => e.Email == email && e.Id != excludeId);

    public async Task AddAsync(Employee employee) =>
        await _context.Employees.AddAsync(employee);

    public void Update(Employee employee) =>
        _context.Employees.Update(employee);

    public void Remove(Employee employee) =>
        _context.Employees.Remove(employee);

    public Task SaveChangesAsync() => _context.SaveChangesAsync();
}
