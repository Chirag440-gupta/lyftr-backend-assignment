# Use official Node.js LTS
FROM node:20-alpine

# Create app directory
WORKDIR /usr/src/app

# Copy package files first (better caching)
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY src ./src

# App runs on this port
EXPOSE 3000

# Start server
CMD ["node", "src/server.js"]
