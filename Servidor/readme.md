
# Usuarios

La aplicacion tiene un midleware que decodifica el token para guardar el id en el request, ya no es necesario pasarlo en params ya que el id esta en UUID para terminos de simplicidad

La base de datos tiene por nombre: spa
BD utilizada: postgresql

## GET api/usuarios/

Authorization: Bearer 'token'

Descripción: Obtiene la informacion del usuario.

## POST api/usuarios/register

Descripción: Crea un nuevo usuario.

Body:

```
{
  "username": "carloncho",
  "correo": "carlos@example.com",
  "contraseña": "carlos123",
}
```

## POST api/usuarios/login

Descripción: Inicia sesion con un usuario devolviendo un token.

Body:

```
{
  "username": "carloncho",
  "contraseña": "carlos123",
}
```

## PATCH api/usuarios/

Authorization: Bearer 'token'

Descripción: Actualiza parcialmente un usuario.

Body:

```
{
  "nombre": "carlochito",
  "correo": "carlos.nuevo@example.com"
}
```

## DELETE api/usuario/

Authorization: Bearer 'token'

Descripción: Elimina un usuario por ID.

## POST api/usuarios/imagen

Descripción: Guarda un archivo en el servidor solo si el usuario esta logueado.
Utiliza una carpeta para cada usuario con su id

Ext permitidas: ['.jpg', '.png', '.jpeg', '.webp']

Authorization: Bearer 'token'

Body:

```
{
  "archivo": (archivo en formdata),
}
```
