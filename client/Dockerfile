FROM node:24-slim
WORKDIR /client
COPY package*.json ./
RUN npm ci --include=dev --ignore-scripts
COPY . .
EXPOSE 3000
CMD ["npm", "start", "--", "--host", "0.0.0.0"]
