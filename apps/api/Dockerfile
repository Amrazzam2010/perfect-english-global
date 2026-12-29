FROM node:22-alpine
WORKDIR /app
COPY . .
RUN npm install && npx prisma generate --schema apps/api/prisma/schema.prisma && npm run build -w @pe/api
CMD ["npm","run","start","-w","@pe/api"]
