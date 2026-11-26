FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY src ./src
COPY public ./public
COPY tests ./tests
EXPOSE 3000
CMD ["npm", "start"]
