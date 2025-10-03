# Step 1: Use Node to build the React app
FROM node:24-alpine3.21

# Step 2: Set working directory inside the container
WORKDIR /app

# Step 3: Copy package.json and package-lock.json first
COPY package*.json ./

# Step 4: Install dependencies
RUN npm install

# Step 5: Copy all project files into the container
COPY . .

# Step 6: Build the React app (creates /app/build folder)
RUN npm run build

# Step 7: Install a simple HTTP server to serve static files
RUN npm install -g serve

# Step 8: Tell Docker to expose port 3000
EXPOSE 3000

# Step 9: Run the built app using "serve"
CMD ["npm","run","dev","--","--host","0.0.0.0"]
