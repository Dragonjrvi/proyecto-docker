# Aplicación Web con Docker 

## Descripción

Este proyecto consiste en el despliegue de una aplicación web completa utilizando contenedores Docker, separando sus componentes en frontend, backend y base de datos.

El frontend está desarrollado con React y servido mediante Nginx, el cual también actúa como proxy inverso para redirigir las solicitudes al backend.

El backend está desarrollado con Node.js utilizando Express y se conecta a una base de datos MySQL.

---

## Tecnologías utilizadas

* Frontend: React
* Backend: Node.js + Express
* Base de datos: MySQL
* Servidor web: Nginx
* Contenedores: Docker

---

## Estructura del proyecto

```
/back
/front
README.md
```

---

## Paso a paso para ejecutar el proyecto

### 1. Crear redes Docker

```
docker network create red_front_back
docker network create red_back_db
```

---

### 2. Crear volumen para MySQL

```
docker volume create mysql_data
```

---

### 3. Ejecutar contenedor de MySQL

```
docker run -d --name mysql_db --network red_back_db -e MYSQL_ROOT_PASSWORD=root -e MYSQL_DATABASE=appdb -v mysql_data:/var/lib/mysql mysql:8
```

---

### 4. Crear tabla en la base de datos

```
docker exec -it mysql_db mysql -u root -p
```

Contraseña:

```
root
```

Luego ejecutar:

```
USE appdb;

CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(50)
);
```

---

### 5. Construir imagen del backend

```
docker build -t backend_app ./back
```

---

### 6. Ejecutar backend

```
docker run -d --name backend_app -p 3000:3000 --network red_back_db backend_app
```

Conectar a la red del frontend:

```
docker network connect red_front_back backend_app
```

---

### 7. Construir imagen del frontend

```
docker build -t frontend_app ./front
```

---

### 8. Ejecutar frontend

```
docker run -d --name frontend_app --network red_front_back -p 8080:80 frontend_app
```

---

## Pruebas

Abrir en navegador:

Frontend:

```
http://localhost:8080
```

API (a través de Nginx):

```
http://localhost:8080/api/usuarios
```

---

## Funcionalidad

* Visualización de usuarios
* Creación de usuarios
* Persistencia en base de datos MySQL

---

## Notas

* Nginx funciona como proxy inverso hacia el backend
* Se utilizan redes Docker separadas para comunicación entre servicios
* La base de datos utiliza un volumen para persistencia de datos
* No se utiliza docker-compose
* Las imágenes del frontend y backend utilizan multi-stage build
