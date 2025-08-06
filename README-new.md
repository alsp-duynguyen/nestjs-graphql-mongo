# NestJS GraphQL MongoDB Project

A complete NestJS application with MongoDB, GraphQL (Apollo), and JWT authentication.

## Features

- **GraphQL API** with Apollo Server
- **MongoDB** integration with Mongoose
- **JWT Authentication** (register/login)
- **Code-first approach** with decorators
- **Auto-generated GraphQL schema**
- **Multiple modules**: Base, IDM, Screen, FileAsset, Playlist, Schedule, Settings

## Prerequisites

- Node.js 18+
- MongoDB (local or remote)
- npm or yarn

## Installation

```bash
# Install dependencies
npm install

# Start MongoDB (if running locally)
mongod

# Start the application
npm run start
```

## GraphQL Playground

Once the application is running, you can access the GraphQL Playground at:

```
http://localhost:3000/graphql
```

## Available Queries & Mutations

### Health Check
```graphql
query {
  healthCheck {
    status
    timestamp
    version
    uptime
  }
}

query {
  version
}
```

### Authentication (IDM Module)
```graphql
# Register
mutation {
  register(registerInput: {
    email: "test@example.com"
    password: "password123"
    firstName: "John"
    lastName: "Doe"
  }) {
    token
    user {
      id
      email
      firstName
      lastName
      role
      isActive
    }
  }
}

# Login
mutation {
  login(loginInput: {
    email: "test@example.com"
    password: "password123"
  }) {
    token
    user {
      id
      email
      firstName
      lastName
      role
      isActive
      lastLogin
    }
  }
}
```

### Playlist Management
```graphql
# Create Playlist
mutation {
  createPlaylist(createPlaylistInput: {
    name: "My Playlist"
    description: "A sample playlist"
    duration: 300
    isActive: true
  }) {
    id
    name
    description
    duration
    isActive
    createdAt
    updatedAt
  }
}

# Get All Playlists
query {
  getPlaylists {
    id
    name
    description
    duration
    isActive
    createdAt
    updatedAt
  }
}

# Get Single Playlist
query {
  getPlaylist(id: "PLAYLIST_ID_HERE") {
    id
    name
    description
    duration
    isActive
    createdAt
    updatedAt
  }
}

# Update Playlist
mutation {
  updatePlaylist(updatePlaylistInput: {
    id: "PLAYLIST_ID_HERE"
    name: "Updated Playlist"
    description: "Updated description"
  }) {
    id
    name
    description
    duration
    isActive
    updatedAt
  }
}

# Remove Playlist
mutation {
  removePlaylist(id: "PLAYLIST_ID_HERE")
}
```

## CLI Commands Used to Create This Project

```bash
# Create NestJS project
npx @nestjs/cli new nestjs-graphql-mongo

# Install dependencies
npm install @nestjs/graphql @nestjs/apollo @apollo/server graphql
npm install @nestjs/mongoose mongoose
npm install @nestjs/jwt @nestjs/passport passport passport-jwt passport-local
npm install bcrypt class-validator class-transformer

# Generate modules
nest generate module base
nest generate module idm
nest generate module screen
nest generate module file-asset
nest generate module playlist
nest generate module schedule
nest generate module settings

# Generate services and resolvers
nest generate service base && nest generate resolver base
nest generate service idm && nest generate resolver idm
nest generate service playlist && nest generate resolver playlist
# ... and so on for other modules
```

## Environment Variables

Create a `.env` file in the root directory:

```env
MONGODB_URI=mongodb://localhost:27017/nestjs-graphql-mongo
JWT_SECRET=your-secret-key-here
PORT=3000
```

## Development

```bash
# Development mode
npm run start:dev

# Watch mode
npm run start:dev

# Production mode
npm run start:prod

# Build
npm run build

# Test
npm run test
```
