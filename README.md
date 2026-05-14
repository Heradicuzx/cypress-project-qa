# QA Automation Project

Proyecto de automatización y pruebas de carga realizado con:

- Cypress
- K6
- Apache JMeter

---

# Funcionalidades automatizadas

## Cypress

- Login automatizado
- Navegación al módulo Radicación
- Acceso a ventanilla recibida
- Automatización de flujo web

## K6

- Simulación de 50 usuarios virtuales
- Prueba de carga sobre portal comercial
- Envío de peticiones HTTP POST
- Medición de rendimiento y concurrencia

## JMeter

- Configuración de prueba HTTP POST
- Simulación de múltiples usuarios
- Generación de métricas de rendimiento
- Reportes de tiempos de respuesta

---

# Tecnologías usadas

- JavaScript
- Cypress
- K6
- Apache JMeter

---

# Estructura del proyecto

```text
cypress/
│
├── cypress/
│   ├── e2e/
│   │   └── spec.cy.js
│
├── load-test.js
├── jmeter-test.jmx
├── README.md
├── .gitignore
├── package.json
└── cypress.config.js
```

---

# Ejecución

## Cypress

Instalar dependencias:

```bash
npm install
```

Ejecutar Cypress:

```bash
npx cypress open
```

---

## K6

Ejecutar prueba de carga:

```bash
& "C:\Program Files\k6\k6.exe" run load-test.js
```

---

## JMeter

1. Abrir Apache JMeter
2. Cargar el archivo `jmeter-test.jmx`
3. Ejecutar la prueba usando el botón Start

---

# Resultados esperados

- Automatización exitosa del login
- Navegación automática al módulo de radicación
- Simulación de usuarios virtuales
- Obtención de métricas de rendimiento
- Validación básica de carga y estabilidad

---

# Autor

Proyecto desarrollado por Santiago Gonzalez.