My Digital Portfolio 🚀

MyPortfolio es mi CV digital interactivo, desarrollado con HTML, CSS y JavaScript, pensado para mostrar de forma clara y atractiva mis proyectos, habilidades y experiencia profesional. Está diseñado para ser 100% responsivo, funcionando perfectamente en desktop, tablet y mobile.

🌐 Demo en vivo

https://sambuchito.github.io/front-proyecto-final/

Este proyecto es una aplicación web construida principalmente con [Framework/Librería principal, ej: React, Angular, Vue.js] y [Lenguaje de programación, ej: TypeScript, JavaScript].

🛠️ Tecnologías Utilizadas

Una lista de las principales tecnologías y herramientas utilizadas en el desarrollo de este frontend:

Framework/Librería (React v18.2.0): El corazón de la interfaz de usuario.

Lenguaje (TypeScript v5.0.4) Para la lógica de programación.

Librería de Estilos/CSS Framework: Para la definición de estilos.

Empaquetador/Bundler,(Vite): Para compilar y servir la aplicación.

⚙️ Configuración y Ejecución Local
Sigue estos pasos para levantar la aplicación en tu entorno de desarrollo local.

1. Requisitos Previos
Asegúrate de tener instalado:

Node.js ([Versión recomendada, ej: v18+])

npm o Yarn o pnpm (el gestor de paquetes que uses)

2. InstalaciónClona el repositorio e instala las dependencias:

Bash

# Clona el repositorio (si aún no lo has hecho)
git clone https://github.com/sambuchito/front-proyecto-final.git
cd front-proyecto-final/  # Ajusta si es necesario

# Instala las dependencias (elige el comando que corresponda)
npm install
# o
yarn install
# o
pnpm install


3. Variables de Entorno

Este proyecto requiere ciertas variables de entorno para funcionar correctamente. Crea un archivo llamado .env en la raíz del proyecto y añade las siguientes variables (ajusta los nombres y valores según tu configuración):

# Ejemplo de variables de entorno

VITE_API_BASE_URL="http://localhost:8080/api"
VITE_OTHER_SERVICE_KEY="tu_clave_aqui"


4. Ejecución del Proyecto

Ejecuta el siguiente comando para iniciar la aplicación en modo desarrollo:
Bash
# Generalmente, el script de desarrollo es 'dev' o 'start'
npm run dev
# o
yarn dev
# o
pnpm dev

La aplicación estará disponible en http://localhost:5173.

🧪 Scripts Principales

Los siguientes scripts están definidos en package.json:

Script	        Descripción					

dev	            Inicia la aplicación en modo desarrollo.					
build	        Compila la aplicación para producción. Los archivos generados se encuentran en la carpeta dist/.					
test	        Ejecuta las pruebas unitarias y de integración.					
lint	        Ejecuta el linter para revisar la calidad del código.					
preview	        Sirve la build de producción de forma local para verificación.					