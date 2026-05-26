# 1. Build the React application using Node
FROM node:20-alpine AS build-env
WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install

# Copy source files and compile the production build
COPY . .
RUN npm run build

# 2. Serve the static files using Nginx (industry standard for high performance)
FROM nginx:alpine
COPY --from=build-env /app/dist /usr/share/nginx/html

# Expose Nginx default web port
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]