# Pasos para empezar a vender

La tienda ya está preparada para cobrar de verdad, medir las ventas de tus anuncios y cumplir lo básico legal.
Solo tienes que rellenar la configuración de `productos.js`. Sigue los pasos en orden.

---

## Paso 1 — Proveedor del proyector de nieve (¡urgente: es temporada!)

Hoy es 3 de diciembre: para vender en Navidad y Reyes **necesitas un proveedor con stock en Europa esta misma semana**. Si sale desde China (10–20 días) no llega a tiempo.

| Opción | Qué es | Cómo encontrarlo |
|---|---|---|
| **A. CJdropshipping** (la más rápida para empezar) | Dropshipping con almacenes en la UE | Busca "snowflake projector" o "christmas projector light" y filtra por **Ship from: Poland / Germany / Spain**. Elige uno con plazo a España de 3–7 días |
| **B. Comprar 20–40 unidades en stock** | Las tienes en casa y las envías tú con Correos o SEUR en 1–3 días | AliExpress con filtro **"Envío desde España"**, o mayoristas en Alibaba con almacén en la UE |
| **C. Proveedores de Fruugo, ManoMano o eBay** | Vendedores que ya envían a la UE | Contacta con el vendedor y pregúntale si hace dropshipping o venta al por mayor |

**Elige un proyector LED, no láser.** Los láser tienen normas de seguridad más estrictas.

Antes de comprar, exige al proveedor:
- **Declaración de conformidad CE** e informes de compatibilidad electromagnética (EMC) y de baja tensión (LVD). Es un aparato eléctrico y la ley lo exige.
- **Certificado de protección IP65.** Muchos anuncios dicen "IP65" sin serlo, y la web lo promete.
- **Enchufe europeo, mando con temporizador e instrucciones en español.**
- Las **especificaciones reales** (efectos, superficie, longitud del cable). Si no coinciden con la web, cámbialas en `index.html` o en `productos.js`.

**Aviso legal de aparatos eléctricos:** quien vende un aparato eléctrico en España puede estar obligado a inscribirse en el **Registro de Aparatos Eléctricos y Electrónicos (RAEE)** y a cumplir la normativa de pilas (el mando lleva pila). Si tu proveedor ya los vende en España, pregúntale si él se hace cargo. Si no, consúltalo con tu gestor.

No pude abrir las webs de los proveedores desde aquí, así que **confirma tú el precio, el stock y los plazos** antes de pagar.

## Paso 2 — Cobrar con Stripe (unos 30 minutos)

1. Crea tu cuenta en **stripe.com/es** y verifica tu identidad y tu cuenta bancaria. Para facturar necesitarás estar dado de alta como autónomo.
2. Ve a **Catálogo de productos → Añadir producto** y crea tres productos con el IVA incluido:
   - "Proyector de nieve — 1 unidad": 27,95 €
   - "Proyector de nieve — Pack 2": 44,95 €
   - "Proyector de nieve — Pack 3": 59,95 €
3. Ve a **Payment Links → Nuevo** y crea un enlace por producto. En cada uno:
   - Activa **Recopilar direcciones de envío** (País: España).
   - Activa **Recopilar números de teléfono**, que el transportista los pide.
   - En **Después del pago**, elige "No mostrar página de confirmación, redirigir a tu web" y pon
     `https://007rubioo.github.io/OACE/tienda/gracias.html?pack=1` (con `pack=2` y `pack=3` en los otros dos enlaces).
4. Copia los 3 enlaces (`https://buy.stripe.com/...`) y pégalos en `productos.js` → `enlacesPago`.

En cuanto pegues el primer enlace, la web cambia sola a **modo venta**:
- El botón pasa a ser **"Comprar ahora"** y lleva directamente al pago. Apple Pay y Google Pay funcionan sin configurar nada.
- Se ocultan el carrito y la cuenta obligatoria, porque cada paso extra hace perder ventas. Stripe ya pide el email y envía el recibo.
- El **efecto elegido** te llega en cada pago de Stripe en el campo *client_reference_id* (`blanco`, `hielo` o `color`).
- Los packs sin enlace no se muestran.

## Paso 3 — Píxel de Meta, para tus anuncios (unos 10 minutos)

1. Ve a **Meta Business Suite → Administrador de eventos → Conectar orígenes de datos → Web** y crea el píxel.
2. Copia el **ID del píxel** (un número) y pégalo en `productos.js` → `metaPixelId`.
3. La web enviará automáticamente estos eventos:
   - `PageView` y `ViewContent` al entrar;
   - `InitiateCheckout` al pulsar "Comprar ahora";
   - **`Purchase` con el importe** al volver de Stripe.
4. En tus campañas, optimiza por **Compra (Purchase)**.

El píxel solo se activa si el visitante pulsa **"Aceptar"** en el aviso de cookies, como exige la ley. Ese aviso aparece solo cuando hay un píxel configurado.

## Paso 4 — Fotos reales

Las fotos reales de tu muestra venden mucho más que la ilustración.
1. Haz de 4 a 6 fotos, **siempre de noche**:
   - la fachada entera con los copos;
   - el proyector clavado en el jardín;
   - el salón o el cuarto de los niños con el efecto;
   - el contenido de la caja.
2. Súbelas a `tienda/img/` (formato .jpg, unos 1200 px de ancho).
3. Escribe sus rutas en `productos.js` → `fotos`. La galería con miniaturas aparece sola.

## Paso 5 — Datos legales

1. Rellena `productos.js` → `empresa` (titular, NIF, dirección y email). Esos datos aparecen solos en `legal.html`, en el pie de página y en la página de gracias.
2. Revisa `legal.html` y completa lo que va entre corchetes, como quién paga el envío de las devoluciones.
3. Si puedes, que lo mire tu gestor.

## Paso 6 — Publicar

1. Activa GitHub Pages (instrucciones en la conversación) o compra un dominio propio (unos 10 €/año, por ejemplo `nevia.es`). Un dominio propio da más confianza en los anuncios.
2. Haz una compra de prueba con el **modo de prueba de Stripe** (tarjeta `4242 4242 4242 4242`).
3. Comprueba que llegas a la página de gracias y que el evento `Purchase` aparece en el Administrador de eventos.

## Paso 7 — Cuando entra un pedido

1. Stripe te avisa por email. En el pago verás el pack, el efecto (`client_reference_id`), la dirección y el teléfono.
2. Pide el producto al proveedor, o envíalo tú si tienes stock.
3. Envía al cliente un email con el número de seguimiento.
4. A los 7 días de la entrega, pide una reseña.

## Números (estimación: confírmalos con tu proveedor)

| | 1 proyector | Pack 2 | Pack 3 |
|---|---|---|---|
| Precio (IVA incluido) | 27,95 € | 44,95 € | 59,95 € |
| Sin IVA (÷ 1,21) | 23,10 € | 37,15 € | 49,55 € |
| Producto + envío (estimación) | −14 € | −25 € | −35 € |
| Comisión de Stripe (~2 %) | −0,65 € | −0,90 € | −1,10 € |
| **Margen antes de publicidad** | **≈ 8,50 €** | **≈ 11 €** | **≈ 13,50 €** |

Si el proveedor te lo deja más barato de 10 € con envío, el margen sube mucho. Negocia, o compra stock.

## Para tus anuncios

- **Tu límite (CPA):** si cada venta te cuesta en anuncios más de **9–11 €**, pierdes dinero.
- **Hay muy poco tiempo:** empieza ya con 20–30 €/día. Cada día sin anuncios es un día de temporada perdido.
- **Público:** personas de 25 a 60 años en España con casa o terraza. Usa segmentación amplia y deja que Meta optimice por compra.
- **El vídeo es lo que vende:** de noche, primero la fachada a oscuras, luego se enciende y aparecen los copos. Filma en horizontal y en vertical.
- **Ganchos para los primeros 2 segundos:**
  - "Mis vecinos creen que he contratado a un decorador"
  - "Así he decorado toda la fachada en 1 minuto"
  - "Sin escaleras: la decoración de Navidad más fácil"
  - "Los niños alucinan cuando lo enciendo"
- **Fechas:** la barra superior cuenta los días hasta el **15 de diciembre** (Navidad) y luego hasta el **1 de enero** (Reyes). Ajusta `fechaLimiteNavidad` y `fechaLimiteReyes` en `productos.js` a los plazos reales de tu proveedor.
- **Después de Reyes** las ventas de este producto caen en picado. Para hasta octubre, o cambia a otro producto.
