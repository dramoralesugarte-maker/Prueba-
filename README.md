# Cotizador comercial

Edita el cliente y los servicios, ajusta el IVA y usa **Imprimir o guardar PDF** para elegir el destino en el navegador. Los cambios se pierden al recargar. Los nombres, precios en soles peruanos (PEN) y el IVA del 16 % son ejemplos.

## Ejecutar en local

Desde la carpeta que contiene index.html, con Python 3 instalado, ejecuta

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Abre http://127.0.0.1:8000/ y detén el servidor con Ctrl+C. También puedes abrir index.html directamente.

## Prueba manual

1. Comprueba que el subtotal sea S/ 8,000.00, el impuesto S/ 1,280.00 y el total S/ 9,280.00.
2. Cambia el IVA a 0 y verifica que el total baje a S/ 8,000.00.
3. Agrega un servicio de dos unidades a S/ 100.00 cada una. El total debe subir a S/ 8,200.00. Elimina la fila para volver al importe anterior.
4. Revisa el formulario en móvil y comprueba que el PDF incluya el cliente, los servicios y el total.

## Publicar en GitHub Pages

1. Personaliza la marca y el IVA en index.html y los servicios iniciales en app.js. Evita incluir datos privados en el repositorio.
2. Crea un repositorio vacío en GitHub. Desde la carpeta del proyecto, sustituye USUARIO y REPOSITORIO y ejecuta con Git autenticado

   ```sh
   git add AGENTS.md README.md index.html estilos.css app.js netlify.toml
   git commit -m "Inicializa el cotizador comercial"
   git remote add origin https://github.com/USUARIO/REPOSITORIO.git
   git push -u origin main
   ```

3. En GitHub, abre **Settings → Pages**. En **Build and deployment**, elige **Deploy from a branch**, selecciona **main** y **/(root)** y pulsa **Save**.
4. Cuando termine el despliegue, abre la URL indicada en Pages y repite la prueba manual. Los siguientes cambios enviados a main se publicarán automáticamente.

## Publicar en Netlify

Importa el repositorio del cotizador en Netlify y selecciona la rama `main`. Deja **Base directory** vacío.

| Campo | Valor |
| --- | --- |
| Build command | Dejar vacío |
| Publish directory | `.` |

Pulsa **Deploy**. Netlify servirá el sitio estático desde la raíz, donde están `index.html` y `netlify.toml`.
