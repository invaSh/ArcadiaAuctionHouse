## Arcadia Auction House 
###### Arcadia is a web application build with Microservices architecture that allows users to hold auctions and have other users bid on items.

##### Technology stack includes .NET Core v.8 with Docker Containers and Next.js API for the frontend
#### Service 1: Auction + Item Service, with PostgreSQL database.  
#### Service 2: Search, with MongoDB database.  
#### Service 3: Bid with MongoDB database.
#### Service 4: Gateway Service with Yarp Reverse Proxy
#### Service 5: Identity Service with DuendeIdentityServer and PostgreSQL
#### Service 6: Image Service with Cloudinary API
#### Service 7: Story Service with PostgreSQL
#### Service 8: Notification Service (real-time) with SignalR and PostgreSQL


---

## Running the project

### Prerequisites
- Docker Desktop (running)
- Node.js 18+ and npm
- (Optional, only to build/debug outside Docker) .NET 8 SDK

### 1. Backend (all services + Postgres, MongoDB, RabbitMQ)
```bash
cp .env.example .env        # only needed for image uploads: set CLOUDINARY_URL
docker compose up --build
```

| Service | URL |
|---|---|
| Gateway (what the frontend calls) | http://localhost:6001 |
| Identity (login/register) | http://localhost:5000 |
| Auction / Search / Bid / Notify / Image / Story | :5001 / :7002 / :7003 / :7004 / :7005 / :7006 |
| RabbitMQ UI | http://localhost:15672 (guest / guest) |

### 2. Frontend
```bash
cd client/arcadia-client
cp .env.example .env.local   # then set NEXTAUTH_SECRET (openssl rand -base64 32)
npm install
npm run dev                  # http://localhost:3000
```

The frontend must run on port 3000: the IdentityServer client `nextApp` has `http://localhost:3000` as its redirect URI.

### Notes
- Build output (`bin/`, `obj/`, `out/`), `.vs/`, `*.user`, `.env` files and the generated IdentityServer signing keys are git-ignored. Do not commit them.
- If port 5432 is already in use, set `POSTGRES_PORT=5433` (or any free port) in `.env`. The services talk to Postgres over the Docker network, so this only changes the port exposed to your machine.
- Image uploads need a real `CLOUDINARY_URL` in `.env`. Without it everything else still works, and `image-svc` logs a warning.
- To reset all data: `docker compose down -v`.
