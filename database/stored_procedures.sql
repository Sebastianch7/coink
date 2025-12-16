-- Register User
CREATE OR REPLACE FUNCTION sp_RegisterUser(
    p_Name VARCHAR,
    p_Phone VARCHAR,
    p_Address VARCHAR,
    p_MunicipalityId INT
)
RETURNS VOID AS $$
BEGIN
    INSERT INTO Users (Name, Phone, Address, MunicipalityId)
    VALUES (p_Name, p_Phone, p_Address, p_MunicipalityId);
END;
$$ LANGUAGE plpgsql;

-- Get Countries
CREATE OR REPLACE FUNCTION sp_GetCountries()
RETURNS TABLE (Id INT, Name VARCHAR) AS $$
BEGIN
    RETURN QUERY SELECT c.Id, c.Name FROM Countries c;
END;
$$ LANGUAGE plpgsql;

-- Get Departments By Country
CREATE OR REPLACE FUNCTION sp_GetDepartmentsByCountry(p_CountryId INT)
RETURNS TABLE (Id INT, Name VARCHAR, CountryId INT) AS $$
BEGIN
    RETURN QUERY SELECT d.Id, d.Name, d.CountryId FROM Departments d WHERE d.CountryId = p_CountryId;
END;
$$ LANGUAGE plpgsql;

-- Get Municipalities By Department
CREATE OR REPLACE FUNCTION sp_GetMunicipalitiesByDepartment(p_DepartmentId INT)
RETURNS TABLE (Id INT, Name VARCHAR, DepartmentId INT) AS $$
BEGIN
    RETURN QUERY SELECT m.Id, m.Name, m.DepartmentId FROM Municipalities m WHERE m.DepartmentId = p_DepartmentId;
END;
$$ LANGUAGE plpgsql;
