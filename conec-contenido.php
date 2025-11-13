<?php
    $ConectBDD = mysqli_connect ("localhost", "Kwanger", "IchiroAkuma0305", "POC", "3306");
    
    if (isset($_POST['Guardar'])){
        $Imagen = $_POST["Imagen_OC"];
        $Nombre = $_POST["Nombre_OC"];
        $Apellido = $_POST["Apellido_OC"];
        $Fecha = $_POST["Fecha_OC"];
        $Edad = $_POST["Edad_OC"];
        $Personalidad = $_POST["Personalidad_OC"];
        $Apariencia = $_POST["Apariencia_OC"];
        $Historia = $_POST["Historia_OC"];
        $Datos = $_POST["Datos_OC"];

        $_Personaje = "INSERT INTO Personajes (Imagen, nombre, apellido, fecha, edad, Personalidad, Apariencia, Historia, Datos) VALUES ('$Imagen', '$Nombre', '$Apellido', '$Fecha', '$Edad', '$Personalidad', '$Apariencia', '$Historia', '$Datos')";

        mysqli_query($ConectBDD, $_Personaje);

    };
    mysqli_close($ConectBDD);
?>