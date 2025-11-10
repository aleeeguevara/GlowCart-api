# Dockerfile
FROM node:22.21.1-alpine
WORKDIR /app

ENV NODE_ENV=development
COPY package*.json ./

RUN npm install

EXPOSE 3000

CMD ["npm", "run", "start:dev"]
