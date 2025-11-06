# Simple Node.js app Dockerfile for Kubernetes demo
FROM node:18-alpine

# Create app directory
WORKDIR /usr/src/app

# Only copy package files first to leverage Docker layer caching when dependencies exist
COPY package*.json ./
RUN if [ -f package.json ]; then npm ci --only=production || npm install --omit=dev; fi

# Bundle app source
COPY . .

# Expose the port the app listens on
EXPOSE 3000

# Healthcheck for container orchestrators (optional; Kubernetes uses probes but this helps locally)
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1:3000/healthz || exit 1

# Default command
CMD ["node", "index.js"]
