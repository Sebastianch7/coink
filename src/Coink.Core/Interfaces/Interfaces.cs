using Coink.Core.DTOs;
using Coink.Core.Entities;

namespace Coink.Core.Interfaces;

public interface IUserRepository
{
    Task RegisterUserAsync(User user);
    Task<IEnumerable<Country>> GetCountriesAsync();
    Task<IEnumerable<Department>> GetDepartmentsByCountryAsync(int countryId);
    Task<IEnumerable<Municipality>> GetMunicipalitiesByDepartmentAsync(int departmentId);
}

public interface IUserService
{
    Task RegisterUserAsync(UserRegistrationDto userDto);
    Task<IEnumerable<LocationDto>> GetCountriesAsync();
    Task<IEnumerable<LocationDto>> GetDepartmentsByCountryAsync(int countryId);
    Task<IEnumerable<LocationDto>> GetMunicipalitiesByDepartmentAsync(int departmentId);
}
