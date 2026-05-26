# Step 1: Build the React application using Node
FROM node:20-alpine AS build-env
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy all source files and compile the production build
COPY . .
RUN npm run build

# Step 2: Serve the static compiled files using Nginx
FROM nginx:alpine
COPY --from=build-env /app/dist /usr/share/nginx/html

# Expose Nginx default web port
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]