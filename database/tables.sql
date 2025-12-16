-- Create Tables
CREATE TABLE Countries (
    Id SERIAL PRIMARY KEY,
    Name VARCHAR(100) NOT NULL
);

CREATE TABLE Departments (
    Id SERIAL PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    CountryId INT NOT NULL,
    CONSTRAINT FK_Departments_Countries FOREIGN KEY (CountryId) REFERENCES Countries(Id)
);

CREATE TABLE Municipalities (
    Id SERIAL PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    DepartmentId INT NOT NULL,
    CONSTRAINT FK_Municipalities_Departments FOREIGN KEY (DepartmentId) REFERENCES Departments(Id)
);

CREATE TABLE Users (
    Id SERIAL PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Phone VARCHAR(20) NOT NULL,
    Address VARCHAR(200) NOT NULL,
    MunicipalityId INT NOT NULL,
    CONSTRAINT FK_Users_Municipalities FOREIGN KEY (MunicipalityId) REFERENCES Municipalities(Id)
);

-- Seed Data
INSERT INTO Countries (Name) VALUES ('Colombia');

INSERT INTO Departments (Name, CountryId) VALUES 
('Antioquia', 1),
('Cundinamarca', 1),
('Valle del Cauca', 1);

INSERT INTO Municipalities (Name, DepartmentId) VALUES
('Medellín', 1),
('Envigado', 1),
('Bogotá', 2),
('Soacha', 2),
('Cali', 3),
('Palmira', 3);
