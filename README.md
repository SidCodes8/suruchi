# Suruchi Blossoms - Deployment Guide

## Prerequisites
- **VPS** (Hostinger or any Linux server)
- **Docker** and **Docker Compose** installed on the server.
- **Domain Name** pointed to your VPS IP.

## Environment Variables
Create a `.env` file in the root directory (same level as `docker-compose.yml`) with the following values:

```env
# Server
PORT=5000
MONGO_URI=mongodb://mongo:27017/suruchi_blossoms
JWT_SECRET=your_super_secret_jwt_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

# Admin Setup (Initial)
ADMIN_EMAIL=admin@suruchiblossoms.com
ADMIN_PASSWORD=securepassword

# Client (Build Time)
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
# OR http://your-vps-ip:5000 if not using a domain/proxy yet
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key_id
```

**Note:** The `NEXT_PUBLIC_API_URL` is baked into the Next.js build. If you change it, you must rebuild the client container.

## Deployment Steps

1. **Clone the Repository**
   ```bash
   git clone <your-repo-url>
   cd suruchi-blossoms
   ```

2. **Setup Environment**
   - Create the `.env` file as described above.
   - Make sure `server/uploads` folder exists (Docker will create the volume but good to know).

3. **Build and Run with Docker Compose**
   ```bash
   docker-compose up -d --build
   ```

4. **Verify Deployment**
   - Frontend: `http://<your-ip>:3000`
   - Backend API: `http://<your-ip>:5000`
   - Admin Login: `http://<your-ip>:3000/admin/login`

## Production Configuration (Nginx)
It is recommended to use Nginx as a reverse proxy to serve the site on port 80/443 (HTTPS).

Example `nginx.conf` snippet:

```nginx
server {
    server_name yourdomain.com;
    location / {
        proxy_pass http://localhost:3000;
        # ... proxy headers
    }
}

server {
    server_name api.yourdomain.com;
    location / {
        proxy_pass http://localhost:5000;
        # ... proxy headers
    }
}
```

## Admin Setup
1. On first launch, you might need to create the initial admin user manually or use the `/api/admin/register` endpoint (if enabled) via Postman.
2. Alternatively, you can seed the database by running a script inside the server container.

## Troubleshooting
- **Images not loading?** Ensure the `uploads` volume is mounted correctly and the `NEXT_PUBLIC_API_URL` matches the URL where the browser can access the server.
- **Razorpay error?** Check if the Key ID and Secret are correct and verify the signature logic in `server/routes/orderRoutes.js`.
