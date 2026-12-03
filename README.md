# Pulso Abierto

Aplicación web desarrollada con React y TypeScript que permite consultar los precios actuales de distintas criptomonedas mediante una API externa.

El proyecto corresponde al desarrollo final de la actividad de Programación Web y utiliza una arquitectura basada en componentes, administración de estado y navegación entre páginas.

## Tecnologías utilizadas

- React 19
- TypeScript
- Vite
- React Router DOM
- Zustand
- Zod
- Vitest
- React Testing Library
- Oxlint
- CoinGecko API

## Funcionalidades principales

- Consulta de precios de Bitcoin, Ethereum y Solana en dólares estadounidenses (USD).
- Visualización de resultados y detalles individuales de cada criptomoneda.
- Navegación entre la página principal y las páginas de detalle.
- Búsqueda y filtrado de criptomonedas.
- Sistema de favoritos para marcar y desmarcar criptomonedas.
- Persistencia de favoritos mediante almacenamiento local, permitiendo conservarlos después de recargar la aplicación.
- Validación de datos mediante Zod.
- Manejo de estados de carga y errores durante las consultas.
- Diseño adaptable a dispositivos móviles y computadores.

## Instalación

Para ejecutar el proyecto localmente, es necesario tener instalado Node.js y npm.

1. Clonar el repositorio:

```bash
git clone https://github.com/jnncortes15/Pulso-Abierto-Modulo4.git
```

2. Ingresar a la carpeta:

```bash
cd Pulso-Abierto-Modulo4
```

3. Instalar las dependencias:

```bash
npm install
```

## Ejecución en desarrollo

Para iniciar el servidor local:

```bash
npm run dev
```

Vite mostrará la dirección local donde se puede visualizar la aplicación desde el navegador.

## Pruebas

Para ejecutar las pruebas automatizadas:

```bash
npm run test
```

Las pruebas utilizan Vitest y React Testing Library para verificar el funcionamiento de los componentes, servicios y funcionalidades de la aplicación.

## Compilación

Para generar la versión de producción:

```bash
npm run build
```

Este comando ejecuta la comprobación de TypeScript y posteriormente genera los archivos optimizados de producción en la carpeta `dist`.

## Análisis de código

Para ejecutar el análisis estático:

```bash
npm run lint
```

Se utiliza Oxlint para detectar posibles problemas en el código.

## Vista previa de producción

Después de compilar el proyecto, se puede visualizar la versión de producción mediante:

```bash
npm run preview
```

## Publicación

El código fuente se encuentra alojado en GitHub y la aplicación se publica mediante Vercel.

**Repositorio GitHub:**

https://github.com/jnncortes15/Pulso-Abierto-Modulo4

**Aplicación publicada en Vercel:**

Pendiente de incorporar la dirección pública después de completar el despliegue.

## Mejora de mantenibilidad

Como mejora de mantenibilidad se creó el componente reutilizable `FavoriteButton.tsx`.

Anteriormente, la lógica y la estructura del botón de favoritos se encontraban duplicadas en los componentes `CryptoCard` y `DetailPage`.

La implementación de un componente independiente permite reutilizar la misma funcionalidad en ambas vistas, evitando duplicación de código y facilitando futuras modificaciones.

Después de realizar este cambio se ejecutaron las pruebas automatizadas y la compilación para comprobar que el funcionamiento de la aplicación se mantuviera correctamente.

## Verificación final

| Verificación | Resultado |
|---|---|
| Ejecución de pruebas automatizadas | Correcto: 9 pruebas aprobadas |
| Comprobación de TypeScript | Correcto |
| Compilación de producción | Correcto |
| Vista previa de producción | Correcto |
| Navegación y funcionalidades principales | Correcto |
| Persistencia de favoritos | Correcto |
| Diseño adaptable | Correcto |
| Publicación en Vercel | Pendiente de verificar |

**Fecha de verificación:** 03/12/2026.

**Nota:** La dirección pública de Vercel y el resultado definitivo del despliegue se incorporarán una vez completada la publicación.