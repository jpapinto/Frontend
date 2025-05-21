FROM node:20.18.0
WORKDIR /app
COPY ./SmartVolt/package*.json ./
RUN npm install
COPY ./SmartVolt .

RUN npm run build
CMD ["npm", "run", "dev", "--", "--host"]
