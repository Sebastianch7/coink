using System.Data;
using Coink.Core.Entities;
using Coink.Core.Interfaces;
using Dapper;
using Npgsql;


namespace Coink.Infrastructure.Repositories;

public class UserRepository : IUserRepository
{
    private readonly string _connectionString;

    public UserRepository(string connectionString)
    {
        _connectionString = connectionString 
                            ?? throw new ArgumentNullException(nameof(connectionString));
    }

    private IDbConnection CreateConnection()
    {
        return new NpgsqlConnection(_connectionString);
    }

    public async Task RegisterUserAsync(User user)
    {
        using var connection = CreateConnection();
        var parameters = new DynamicParameters();
        parameters.Add("p_Name", user.Name);
        parameters.Add("p_Phone", user.Phone);
        parameters.Add("p_Address", user.Address);
        parameters.Add("p_MunicipalityId", user.MunicipalityId);

        await connection.ExecuteAsync("SELECT * FROM sp_RegisterUser(@p_Name, @p_Phone, @p_Address, @p_MunicipalityId)", parameters, commandType: CommandType.Text);
    }

    public async Task<IEnumerable<Country>> GetCountriesAsync()
    {
        using var connection = CreateConnection();
        return await connection.QueryAsync<Country>("SELECT * FROM sp_GetCountries()", commandType: CommandType.Text);
    }

    public async Task<IEnumerable<Department>> GetDepartmentsByCountryAsync(int countryId)
    {
        using var connection = CreateConnection();
        var parameters = new DynamicParameters();
        parameters.Add("p_CountryId", countryId);
        
        return await connection.QueryAsync<Department>("SELECT * FROM sp_GetDepartmentsByCountry(@p_CountryId)", parameters, commandType: CommandType.Text);
    }

    public async Task<IEnumerable<Municipality>> GetMunicipalitiesByDepartmentAsync(int departmentId)
    {
        using var connection = CreateConnection();
        var parameters = new DynamicParameters();
        parameters.Add("p_DepartmentId", departmentId);

        return await connection.QueryAsync<Municipality>("SELECT * FROM sp_GetMunicipalitiesByDepartment(@p_DepartmentId)", parameters, commandType: CommandType.Text);
    }
}
