CREATE DATABASE IF NOT EXISTS POC;
use POC;

CREATE TABLE Personajes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    Imagen VARCHAR (255),
    nombre VARCHAR (50),
    apellido VARCHAR (50),
    fecha DATE,
    edad INT,
    Personalidad TEXT,
    Apariencia TEXT,
    Historia TEXT,
    Datos TEXT
);