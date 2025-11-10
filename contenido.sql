CREATE DATABASE IF NOT EXISTS Formulario;
use Formulario;

CREATE TABLE contenido (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100),
    apellido VARCHAR (100),
    fecha INT,
    edad INT,
    Personalidad TEXT,
    Apariencia TEXT,
    Historia TEXT,
    Datos TEXT,
);