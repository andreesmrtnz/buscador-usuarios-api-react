# Buscador de Usuarios con React

Una aplicación web desarrollada en React que permite buscar y ordenar usuarios obtenidos de la API de Random User.

## 🚀 Funcionalidades

- **Búsqueda en tiempo real**: Filtra usuarios por nombre (primero o apellido)
- **Lista de usuarios**: Muestra información completa incluyendo foto, nombre y email
- **Ordenamiento alfabético**: Botón para ordenar usuarios por nombre
- **Filtrado dinámico**: Los resultados se actualizan automáticamente al escribir
- **Estado global**: Gestión de estado usando Context API y useReducer

## 🛠️ Tecnologías Utilizadas

- **React 18** - Biblioteca de interfaz de usuario
- **Vite** - Herramienta de construcción y desarrollo
- **Context API** - Gestión de estado global
- **useReducer** - Manejo de estado complejo
- **Hooks personalizados** - Lógica reutilizable
- **Fetch API** - Consumo de API externa

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── BuscadorUsuarios.jsx    # Componente de búsqueda y ordenamiento
│   └── ListaUsuarios.jsx       # Lista de usuarios filtrados
├── context/
│   ├── filters.jsx             # Contexto de filtros
│   └── FiltersProvider.jsx     # Proveedor del contexto
├── hooks/
│   ├── useFilter.jsx           # Hook para acceder a filtros
│   └── useUsuarios.jsx        # Hook para obtener usuarios de la API
├── reducers/
│   └── FilterReducer.jsx      # Reducer para manejar filtros
└── App.jsx                     # Componente principal
```

## 🔧 Características Técnicas

- **API Integration**: Consumo de `https://randomuser.me/api` para obtener 20 usuarios
- **Filtrado inteligente**: Búsqueda insensible a mayúsculas/minúsculas
- **Ordenamiento eficiente**: Ordenamiento alfabético por nombre
- **Componentes reutilizables**: Arquitectura modular y escalable
- **Estado inmutable**: Uso de spread operator para evitar mutaciones

## 🎯 Cómo Funciona

1. La aplicación carga 20 usuarios aleatorios al iniciar
2. El usuario puede escribir en el campo de búsqueda para filtrar resultados
3. Los resultados se filtran en tiempo real mostrando coincidencias por nombre
4. El botón de ordenamiento permite alternar entre lista ordenada y desordenada
5. La interfaz se actualiza dinámicamente reflejando el estado actual

## 🚀 Instalación y Uso

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Construir para producción
npm run build
```

## 📱 Interfaz de Usuario

- **Campo de búsqueda**: Input de texto para filtrar usuarios
- **Botón de ordenamiento**: Alterna entre orden alfabético y orden original
- **Lista de usuarios**: Cada usuario muestra foto, nombre completo y email
- **Indicador de estado**: Muestra si la lista está ordenada o no

## 🔍 Filtros Disponibles

- **Búsqueda por texto**: Filtra por nombre o apellido
- **Ordenamiento**: Ordena alfabéticamente por nombre
- **Combinación**: Ambos filtros funcionan simultáneamente

## 💡 Arquitectura del Estado

- **FiltersContext**: Proporciona acceso global a los filtros
- **FilterReducer**: Maneja las acciones de búsqueda y ordenamiento
- **Estado local**: Cada componente mantiene su estado específico
- **Flujo unidireccional**: Los cambios fluyen desde el reducer hacia los componentes
