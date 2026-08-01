namespace LuftbornEmployeeApp.Api.Services;

public class DuplicateEmailException : Exception
{
    public DuplicateEmailException(string email) : base($"An employee with email '{email}' already exists.")
    {
    }
}
