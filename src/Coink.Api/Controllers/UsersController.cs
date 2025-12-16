using Coink.Core.DTOs;
using Coink.Core.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace Coink.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class UsersController : ControllerBase
{
    private readonly IUserService _userService;

    public UsersController(IUserService userService)
    {
        _userService = userService;
    }

    [HttpPost]
    public async Task<IActionResult> RegisterUser([FromBody] UserRegistrationDto userDto)
    {
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }

        try
        {
            await _userService.RegisterUserAsync(userDto);
            return Ok(new { Message = "User registered successfully" });
        }
        catch (Exception ex)
        {
            // Log exception
            return StatusCode(500, new { Message = "An error occurred while registering the user.", Details = ex.Message });
        }
    }

    [HttpGet("countries")]
    public async Task<IActionResult> GetCountries()
    {
        var countries = await _userService.GetCountriesAsync();
        return Ok(countries);
    }

    [HttpGet("departments/{countryId}")]
    public async Task<IActionResult> GetDepartments(int countryId)
    {
        var departments = await _userService.GetDepartmentsByCountryAsync(countryId);
        return Ok(departments);
    }

    [HttpGet("municipalities/{departmentId}")]
    public async Task<IActionResult> GetMunicipalities(int departmentId)
    {
        var municipalities = await _userService.GetMunicipalitiesByDepartmentAsync(departmentId);
        return Ok(municipalities);
    }
}
