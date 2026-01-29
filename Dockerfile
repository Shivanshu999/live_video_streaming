FROM node:20-bookworm

WORKDIR /home/app

# Install ffmpeg only
RUN apt-get update && apt-get install -y ffmpeg \
  && rm -rf /var/lib/apt/lists/*

# Install dependencies
COPY package*.json ./
RUN npm install

# Copy source
COPY . .

# Dev tooling
RUN npm install -g nodemon

EXPOSE 3000

CMD ["nodemon", "src/index.js"]
