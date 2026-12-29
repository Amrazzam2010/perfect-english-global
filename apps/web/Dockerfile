FROM node:22-alpine
WORKDIR /app
COPY . .
RUN npm install && npm run build -w @pe/web
CMD ["npm","run","start","-w","@pe/web"]
