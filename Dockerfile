FROM node:20-alpine

# Crear directorio de trabajo
WORKDIR /usr/src/app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar dependencias
RUN npm install

# Copiar el resto del código
COPY . .

# Compilar el proyecto
RUN npm run build

# Exponer el puerto de NestJS
EXPOSE 3000

# Comando para iniciar
CMD ["npm", "run", "start:dev"]