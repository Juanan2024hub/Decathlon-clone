# DecathlonClone

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.13.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.



# Proyecto E-commerce / Marketplace con Angular 20

## Objetivo
Proyecto e-commerce tipo Decathlon creado para aprender **Angular moderno (v20)** con un enfoque profesional y escalable.

El objetivo es dominar:
- Arquitectura frontend moderna
- Angular Signals
- Angular sin zone.js (zoneless)
- Buenas prácticas reales de proyecto

---

## Stack tecnológico
- **Angular 20** (standalone, versión fijada explícitamente)
- **TypeScript**
- **Angular Signals** (state, computed, effects)
- **Angular Router moderno** (lazy loading)
- **Zoneless** (sin `zone.js`)
- **Tailwind CSS**
- **DaisyUI**
- **json-server** + **json-server-auth** (backend mock)

---

## Decisiones técnicas clave
- Aplicación **SPA (Single Page Application)**
- Sin SSR en la fase inicial (preparada para futuro SSR)
- Detección de cambios basada en **Signals**
- Estilos con **CSS + Tailwind** (preparado para migrar a Sass)
- UI basada en Tailwind + DaisyUI (no Angular Material)
- Arquitectura **core / shared / features**

---

## Estructura del proyecto


---

## Arquitectura por capas

### core
- Servicios singleton
- Configuración global
- Guards e interceptors
- Clientes HTTP

### shared
- Componentes presentacionales
- Pipes y directivas comunes
- Sin lógica de dominio

### features
- Dominio y casos de uso
- Routing propio por feature
- Estado con Signals
- Data-access por feature

---

## Gestión de estado (Signals-first)
Cada feature importante gestiona su estado en `data-access/`:

- `state`: datos, loading, errores
- `computed`: datos derivados
- `effects`: side-effects (HTTP, sincronización)

Sin librerías externas de estado.

---

## Buenas prácticas de estilos (preparado para Sass)
- ❌ No meter lógica de negocio en CSS
- ✅ Tailwind como fuente principal de estilos
- 📦 Estilos especiales centralizados y migrables a Sass

Esto permite introducir Sass (variables, mixins) en el futuro sin refactor masivo.

---

## Backend mock
- **json-server** para exponer recursos REST
- **json-server-auth** para simular login con JWT

Backend fácilmente reemplazable por NestJS o Spring Boot.

---

## Objetivo final
Construir un proyecto:
- Realista y escalable
- Alineado con Angular moderno


---

## Próximos pasos
- Catalog con Signals + API
- Cart y checkout
- ESLint + Prettier + Husky
- Tests (unit + e2e)
- Posible migración a SSR
