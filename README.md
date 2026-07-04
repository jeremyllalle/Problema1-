# Dashboard — Control Estadístico de Procesos

Proyecto estático para **GitHub Pages** sobre el **Problema 1** de la práctica de Control Estadístico de Procesos.

## Contenido
- `index.html`: página principal del dashboard.
- `estilos.css`: estilos modernos y responsivos.
- `preview.js`: previsualización local opcional de imágenes.
- carpeta de imágenes opcional: capturas del problema.
- `README.md`: instrucciones de uso.

## Cómo usarlo
1. Sube estas carpetas y archivos a un repositorio en GitHub.
2. Activa GitHub Pages desde **Settings > Pages**.
3. Selecciona la rama `main` y la carpeta `/root`.
4. Espera unos minutos y abre la URL publicada.

## Dónde colocar tus capturas
Guárdalas dentro de carpeta de imágenes opcional y cambia el `src` en el HTML, por ejemplo:

```html
<img src="mi-captura.jpg" alt="Descripción de la captura" />
```

## Resultado del Problema 1
La carta correcta es **X̄-R** porque:
- el espesor es una variable continua,
- el subgrupo es de tamaño 4,
- se requiere controlar media y variación.

### Excel
- `X̄_i = PROMEDIO(B2:E2)`
- `R_i = MAX(B2:E2)-MIN(B2:E2)`
- `X̄̄ = PROMEDIO(F2:F16)`
- `R̄ = PROMEDIO(G2:G16)`
- `UCL_X = X̄̄ + A2*R̄`
- `LCL_X = X̄̄ - A2*R̄`
- `UCL_R = D4*R̄`
- `LCL_R = D3*R̄`

### Valores comparados
- `X̄̄ = 45.488333`
- `R̄ = 0.373333`
- `UCL_X = 45.760493`
- `LCL_X = 45.216173`
- `UCL_R = 0.851947`
- `LCL_R = 0`

### Minitab
Ruta sugerida:
**Assistant > Control Charts > Xbar-R**

### Interpretación
La carta de medias muestra una tendencia ascendente y varios puntos fuera de control. La variación interna permanece estable, pero la media del proceso se desplaza hacia arriba. Se recomienda revisar calibración, desgaste del blanco y mantenimiento del equipo antes de liberar el proceso.

## Previsualización local
El archivo `preview.js` permite cargar imágenes desde tu computadora y verlas como tarjetas sin desordenar la página.


## Estructura solicitada
Todos los archivos quedan en la raíz del ZIP para que puedas subirlos directo a GitHub Pages sin carpetas internas.
