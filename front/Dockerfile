# --- Étape 1 : construire le site ---
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# --- Étape 2 : servir uniquement le résultat ---
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html