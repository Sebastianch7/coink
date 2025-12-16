using Coink.Core.DTOs;
using Coink.Core.Entities;
using Coink.Core.Interfaces;

namespace Coink.Core.Services;

public class UserService : IUserService
{
    private readonly IUserRepository _userRepository;

    public UserService(IUserRepository userRepository)
    {
        _userRepository = userRepository;
    }

    public async Task RegisterUserAsync(UserRegistrationDto userDto)
    {
        // Business Logic Validation (if any additional needed beyond DTO)
        
        var user = new User
        {
            Name = userDto.Name,
            Phone = userDto.Phone,
            Address = userDto.Address,
            MunicipalityId = userDto.MunicipalityId
        };

        await _userRepository.RegisterUserAsync(user);
    }

    public async Task<IEnumerable<LocationDto>> GetCountriesAsync()
    {
        var countries = await _userRepository.GetCountriesAsync();
        return countries.Select(c => new LocationDto { Id = c.Id, Name = c.Name });
    }

    public async Task<IEnumerable<LocationDto>> GetDepartmentsByCountryAsync(int countryId)
    {
        var departments = await _userRepository.GetDepartmentsByCountryAsync(countryId);
        return departments.Select(d => new LocationDto { Id = d.Id, Name = d.Name });
    }

    public async Task<IEnumerable<LocationDto>> GetMunicipalitiesByDepartmentAsync(int departmentId)
    {
        var municipalities = await _userRepository.GetMunicipalitiesByDepartmentAsync(departmentId);
        return municipalities.Select(m => new LocationDto { Id = m.Id, Name = m.Name });
    }
}
