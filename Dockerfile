FROM node:20

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# بورت Vite للتطوير
EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host"]