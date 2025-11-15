# Admin PWA - Panel de Administración E-commerce

## 📋 Descripción

**Admin PWA** es una Progressive Web Application diseñada como panel de administración integral para plataformas de comercio electrónico. Proporciona una interfaz moderna y completa para gestionar todos los aspectos de una tienda online, desde el catálogo de productos hasta el análisis de ventas, con soporte para múltiples usuarios y roles.

## 🚀 Tipo de Proyecto

**Aplicación Web Progresiva (PWA)** - Panel de Administración E-commerce

## 🛠️ Tecnologías Utilizadas

- **Angular 16.2.0** - Framework frontend SPA
- **TypeScript 5.1.3** - Lenguaje de programación tipado
- **RxJS 7.8.0** - Programación reactiva
- **Node.js** - Entorno de ejecución
- **HTML5 / CSS3 / SCSS** - Estructura y estilos

## 📚 Frameworks y Librerías

### UI/UX
- **ApexCharts 3.44.0** - Gráficos interactivos y dashboards
- **SweetAlert2 11.10.1** - Diálogos y alertas personalizadas
- **Quill Editor 1.3.7** - Editor de texto enriquecido WYSIWYG
- **ngx-awesome-popup 3.2.0** - Modales y popups avanzados
- **angular2-notifications 16.0.1** - Sistema de notificaciones Toast
- **Tailwind CSS / Bootstrap** - Framework de estilos responsivos

### Testing
- **Jasmine 4.6.0** - Framework de testing unitario
- **Karma 6.4.0** - Test runner

### Herramientas de Desarrollo
- **Angular CLI 16.2.0** - Herramienta de desarrollo y build
- **ESLint** - Linter de código
- **Prettier** - Formateo de código

## 🏗️ Arquitectura

### Patrón Arquitectónico: Componentes Modular + Servicios

La aplicación implementa una arquitectura de capas clara:

```
┌─────────────────────────────────────────────┐
│      CAPA DE PRESENTACIÓN (Components)     │
│  Productos | Categorías | Ordenes | etc.   │
└───────────────────┬─────────────────────────┘
                    ↓
┌───────────────────┴─────────────────────────┐
│          COMPONENTES COMPARTIDOS            │
│       Header | Footer | LoadingSpinner     │
└───────────────────┬─────────────────────────┘
                    ↓
┌───────────────────┴─────────────────────────┐
│           CAPA DE SERVICIOS                 │
│  Auth | Productos | Ordenes | Alertas      │
└───────────────────┬─────────────────────────┘
                    ↓
┌───────────────────┴─────────────────────────┐
│      CAPA DE INTERFACES (TypeScript)        │
│  Productos | Ordenes | Clientes | etc.     │
└───────────────────┬─────────────────────────┘
                    ↓
┌───────────────────┴─────────────────────────┐
│           HTTP CLIENT (Angular)             │
│         Comunicación con API REST           │
└───────────────────┬─────────────────────────┘
                    ↓
┌───────────────────┴─────────────────────────┐
│              API Backend REST               │
│         (http://api-pwa.test/api/)          │
└─────────────────────────────────────────────┘
```

- **MVC (Model-View-Controller)** - Patrón principal
- **Arquitectura basada en componentes** - Reutilización de código
- **Arquitectura de servicios** - Lógica de negocio centralizada
- **API RESTful** - Comunicación con backend

## 📁 Estructura del Proyecto

```
admin_pwa/
├── src/
│   ├── app/
│   │   ├── pages/           # 12 módulos de páginas
│   │   ├── servicios/       # 14 servicios HTTP
│   │   ├── componentes/     # Componentes reutilizables
│   │   ├── interfaces/      # 13 interfaces TypeScript
│   │   ├── pipes/           # Pipes personalizados
│   │   └── config/          # Configuración global
│   └── assets/
│       ├── imagenes/
│       └── tema/            # Tema personalizado
├── angular.json
├── tsconfig.json
└── package.json
```

## ✨ Características Principales

### 📦 Gestión de Catálogo
- **Productos**: CRUD completo con carga de imágenes
- **Categorías**: Administración jerárquica
- **Variantes**: Control de color, talla, stock y precio
- **Marcas**: Gestión de fabricantes

### 🎨 Gestión de Contenido
- **Banners**: Administración de publicidad
- **Sliders**: Galerías animadas
- **Empresa**: Configuración de negocio
- **Nosotros**: Sección institucional

### 👥 Gestión de Clientes y Ventas
- **Clientes**: Base de datos completa
- **Órdenes**: Visualización y gestión de pedidos
- **Facturación**: Datos fiscales de clientes
- **Direcciones**: Gestión de envíos

### 📊 Análisis y Reportes
- **Dashboard**: Panel con gráficos de ventas mensuales
- **Reportes de Órdenes**: Estadísticas diarias
- **Facturación Electrónica**: Generación de facturas

### 🔐 Autenticación y Seguridad
- Login con email/contraseña
- Tokens JWT en localStorage
- Control de acceso basado en roles

## 🔧 Instalación

### Prerrequisitos

- Node.js (v16 o superior)
- npm o yarn
- Angular CLI 16.2.0

### Pasos

1. Clonar el repositorio
```bash
git clone https://github.com/dannyggg3/admin_pwa.git
cd admin_pwa
```

2. Instalar dependencias
```bash
npm install
# o
yarn install
```

3. Configurar variables de entorno
```bash
# Editar src/app/config/config.ts
export const AppConfig = {
  apiUrl: 'http://tu-api.com/api/',
  Url: 'http://tu-api.com',
};
```

4. Iniciar el servidor de desarrollo
```bash
npm start
# o
ng serve
```

5. Abrir en navegador
```
http://localhost:4200
```

## 💻 Uso

### Desarrollo
```bash
ng serve
# La aplicación se recargará automáticamente al hacer cambios
```

### Producción
```bash
ng build --configuration production
# Los archivos compilados estarán en dist/pwa-admin
```

### Testing
```bash
ng test        # Tests unitarios
ng e2e         # Tests end-to-end
```

### Linting
```bash
ng lint
```

## 🎯 Rutas Principales

| Ruta | Componente | Descripción |
|------|------------|-------------|
| `/login` | LoginComponent | Autenticación de usuario |
| `/inicio` | DashboardComponent | Panel principal |
| `/productos` | ProductosComponent | Gestión de productos |
| `/categorias` | CategoriasComponent | Gestión de categorías |
| `/clientes` | ClientesComponent | Base de clientes |
| `/ordenes` | OrdenesComponent | Pedidos y ventas |
| `/variantes` | VariantesComponent | Variantes de productos |
| `/empresa` | EmpresaComponent | Configuración de negocio |

## 📊 Características Técnicas Destacadas

### Sistema de Notificaciones Multi-canal
- Toast notifications (angular2-notifications)
- SweetAlert2 (alertas visuales)
- ngx-awesome-popup (popups modales)

### Dashboard Interactivo
- ApexCharts para gráficos
- Visualización de ventas mensuales
- Estadísticas en tiempo real

### Gestión de Variantes
- Stock dinámico por variante
- Actualización debounced (1 segundo)
- Edición en tiempo real

### Pipes Personalizados
- `CalcularStockPipe`: Suma automática de stock de variantes

## 🔌 API Endpoints

La aplicación se conecta a una API REST en `http://api-pwa.test/api/` con los siguientes endpoints:

- `POST /login` - Autenticación
- `GET /productos` - Listar productos
- `POST /productos` - Crear producto
- `PUT /productos/:id` - Actualizar producto
- `DELETE /productos/:id` - Eliminar producto
- `GET /ordenes` - Listar órdenes
- `GET /clientes` - Listar clientes
- ...y más

## 📈 Estadísticas del Proyecto

| Métrica | Cantidad |
|---------|----------|
| Componentes (Pages) | 12 |
| Servicios | 14 |
| Interfaces TypeScript | 13 |
| Pipes personalizados | 1 |
| Librerías externas | 12+ |

## 🚀 Mejoras Futuras

- [ ] Implementar guards de autenticación en rutas
- [ ] Agregar interceptores HTTP para headers centralizados
- [ ] Mejorar gestión de errores HTTP
- [ ] Implementar tests unitarios completos
- [ ] Considerar migración de tokens a httpOnly cookies
- [ ] Agregar modo offline (PWA completo)

## 📄 Licencia

Este proyecto es parte del portafolio de desarrollo de dannyggg3.

## 👤 Autor

**dannyggg3**
- GitHub: [@dannyggg3](https://github.com/dannyggg3)

---

⭐ Si este proyecto te fue útil, considera darle una estrella
