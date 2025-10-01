FROM node:10-alpine

LABEL maintainer V3-Parking

RUN mkdir -p /usr/src/server-dev

WORKDIR /usr/src/server-dev

COPY package*.json ./
RUN npm config set registry http://registry.npmjs.org/ 
RUN npm install

#not copying folder only content inside the folder
COPY /build-output/ ./   

CMD [ "npm", "start" ]