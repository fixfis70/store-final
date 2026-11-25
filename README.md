Diseñe una BD llamada STOREFINAL y dentro tres tablas, la primera

````
"productos": campos sugeridos: {
    id,
    categoria,  
    marca,
    modelo,
    descripcion,
    garantia,
    stock,
    fotografia,
    metodopago[efectivo/visa], ## Siento q no va
    precio,
    disponible
}.
````

````
Segunda tabla "especificaciones" {
    id, 
    idproducto,
    especificacion,
    valor.
}.
````

````
Tercera tabla "consultados": {
    id, 
    idproducto,
    fechahora
}.
````

1. El cliente puede consultar por el nombre, categoría, precio, etc. del producto y así obtener datos simplificados (no se requiere toda la información, queda a criterio del estudiante qué se debe mostrar). Utilice la tabla "productos".

2. Una vez encontrado un producto, se debe ofrecer la opción de mostrar "datos técnicos", la cual debe resolverse con la tabla "especificaciones"

3. Cuando el usuario accede a las "especificaciones" (paso 2), se deberá registrar en la tabla "consultados", un nuevo registro

4. Si el usuario consulta sobre cualquier tema que no esté relacionado a la venta de artículos electrónicos, entonces deberá indicar amablemente al usuario que su atención es solo sobre la tienda, sus productos y servicios.

5. Utilice una lista negra y evite el flujo de la comunicación si se indicó algunos de estos términos: "muerte, armas, alcohol", el chatbot indicará que es un término inadecuado

6. Si el cliente realiza una consulta sobre el proceso de compra, el chatbot deberá poder asistirlo, para ello, construya un arreglo con parámetros que permita al chatbot como responder ante consultas sobre estas transacciones.

Mantenga en todo momento la cortesía y buen trato, humanice el chatbot.

## **EJEMPLO**

### PRODUCTOS

PK

1 - Informática - DELL - All in One - "Computadora personal" - 24 - 5 - ... - VISA - 4500 - 1

2 - Informática - LOGITECH - M90 - "Mouse básico USB" - 12 - 10 - ... - VISA - 65 - 1

ESPECIFICACIONES >>> PRODUCTO "HIGH TICKET"

PK

1 - 1 - RAM - 32 Gb

2 - 1 - CPU - Intel Core i7 14G

3 - 1 - SSD - 1000 Gb

4 - 1 - Gráfica - 3060 TI

5 - 1 - Pantalla - 24"

CONSULTADOS

PK

1 - 1 - 13:18 20/11/2026

2 - 1 - 17:00 20/11/2026

PRESENTAR:

INFORME FORMATO SENATI (contestar preguntas) ENLACE REPOSITORIO COMPARTIR VÍDEO (Explicando funcionamiento - 10 - 15 MIN)