FROM node:22-alpine

WORKDIR /app

COPY package.json .

RUN npm install

COPY . .

EXPOSE 3000

# Usamos nodemon para que se reinicie si cambias el código
CMD ["npm", "run", "dev"]