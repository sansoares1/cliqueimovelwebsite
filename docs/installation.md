# Installation Guide

This guide covers all methods to install and set up the Real Estate CRM platform.

## 📋 System Requirements

### Minimum Requirements
- **Node.js**: 18.0 or higher
- **npm**: 9.0 or higher
- **PostgreSQL**: 14.0 or higher
- **Redis**: 6.0 or higher (optional, for caching)
- **Memory**: 2GB RAM minimum
- **Storage**: 10GB available space

### Recommended Requirements
- **Node.js**: 20.0 or higher
- **PostgreSQL**: 15.0 or higher
- **Redis**: 7.0 or higher
- **Memory**: 4GB RAM or more
- **Storage**: 50GB SSD storage
- **CPU**: 2+ cores

### Supported Operating Systems
- **macOS**: 10.15 or higher
- **Windows**: 10 or higher with WSL2
- **Linux**: Ubuntu 20.04+, CentOS 8+, Debian 11+

## 🚀 Installation Methods

### Method 1: One-Click Deploy (Recommended)

#### Vercel Deploy
1. Click the deploy button:
   [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-org/real-estate-crm)

2. Configure environment variables in Vercel dashboard:
   \`\`\`
   DATABASE_URL=postgresql://user:pass@host:5432/dbname
   NEXTAUTH_SECRET=your-secret-key
   NEXTAUTH_URL=https://your-domain.vercel.app
   \`\`\`

3. Deploy and access your application

#### Railway Deploy
1. Click deploy on Railway:
   [![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/new/template/your-template)

2. Set environment variables in Railway dashboard
3. Connect your custom domain

### Method 2: Manual Installation

#### Step 1: Clone Repository
\`\`\`bash
# Clone the repository
git clone https://github.com/your-org/real-estate-crm.git
cd real-estate-crm

# Or download and extract ZIP file
curl -L https://github.com/your-org/real-estate-crm/archive/main.zip -o crm.zip
unzip crm.zip
cd real-estate-crm-main
\`\`\`

#### Step 2: Install Dependencies
\`\`\`bash
# Install Node.js dependencies
npm install

# Or using Yarn
yarn install

# Or using pnpm (recommended for faster installs)
pnpm install
\`\`\`

#### Step 3: Environment Configuration
\`\`\`bash
# Copy environment template
cp .env.example .env.local

# Edit environment variables
nano .env.local
\`\`\`

Required environment variables:
\`\`\`bash
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/realestate_crm"

# Authentication
NEXTAUTH_SECRET="your-super-secret-jwt-key-here"
NEXTAUTH_URL="http://localhost:3000"

# Email (SendGrid example)
SMTP_HOST="smtp.sendgrid.net"
SMTP_PORT="587"
SMTP_USER="apikey"
SMTP_PASS="your-sendgrid-api-key"
SMTP_FROM="noreply@yourcompany.com"

# File Storage (AWS S3)
AWS_ACCESS_KEY_ID="your-access-key"
AWS_SECRET_ACCESS_KEY="your-secret-key"
AWS_REGION="us-east-1"
AWS_S3_BUCKET="your-bucket-name"

# Redis (optional)
REDIS_URL="redis://localhost:6379"

# App Configuration
NEXT_PUBLIC_APP_NAME="Your Real Estate CRM"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
\`\`\`

#### Step 4: Database Setup
\`\`\`bash
# Install PostgreSQL (Ubuntu/Debian)
sudo apt update
sudo apt install postgresql postgresql-contrib

# Start PostgreSQL service
sudo systemctl start postgresql
sudo systemctl enable postgresql

# Create database and user
sudo -u postgres createuser --createdb --pwprompt realestate_user
sudo -u postgres createdb realestate_crm --owner=realestate_user

# Or using Docker
docker run --name postgres-crm \
  -e POSTGRES_DB=realestate_crm \
  -e POSTGRES_USER=realestate_user \
  -e POSTGRES_PASSWORD=your_password \
  -p 5432:5432 \
  -d postgres:15
\`\`\`

#### Step 5: Database Migration
\`\`\`bash
# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma db push

# Seed initial data (optional)
npx prisma db seed
\`\`\`

#### Step 6: Start Development Server
\`\`\`bash
# Start development server
npm run dev

# Or with custom port
PORT=3001 npm run dev

# Access the application
open http://localhost:3000
\`\`\`

### Method 3: Docker Installation

#### Prerequisites
- Docker 20.0+ installed
- Docker Compose 2.0+ installed

#### Step 1: Clone and Configure
\`\`\`bash
# Clone repository
git clone https://github.com/your-org/real-estate-crm.git
cd real-estate-crm

# Copy Docker environment file
cp .env.docker .env.local

# Edit configuration
nano .env.local
\`\`\`

#### Step 2: Start with Docker Compose
\`\`\`bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Access the application
open http://localhost:3000

# Stop services
docker-compose down
\`\`\`

#### Docker Compose Configuration
\`\`\`yaml
# docker-compose.yml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=development
      - DATABASE_URL=postgresql://postgres:password@db:5432/realestate_crm
    depends_on:
      - db
      - redis
    volumes:
      - ./uploads:/app/uploads

  db:
    image: postgres:15
    environment:
      POSTGRES_DB: realestate_crm
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data

volumes:
  postgres_data:
  redis_data:
\`\`\`

### Method 4: Cloud Platform Deployment

#### AWS EC2 Deployment
\`\`\`bash
# Launch EC2 instance (Ubuntu 22.04 LTS)
# Connect via SSH

# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PostgreSQL
sudo apt install postgresql postgresql-contrib -y

# Install PM2 for process management
sudo npm install -g pm2

# Clone and setup application
git clone https://github.com/your-org/real-estate-crm.git
cd real-estate-crm
npm install
npm run build

# Start with PM2
pm2 start ecosystem.config.js
pm2 startup
pm2 save
\`\`\`

#### DigitalOcean App Platform
\`\`\`yaml
# .do/app.yaml
name: realestate-crm
services:
- name: web
  source_dir: /
  github:
    repo: your-org/real-estate-crm
    branch: main
  run_command: npm start
  environment_slug: node-js
  instance_count: 1
  instance_size_slug: basic-xxs
  routes:
  - path: /
  env:
  - key: NODE_ENV
    value: production
  - key: DATABASE_URL
    value: ${db.DATABASE_URL}

databases:
- name: db
  engine: PG
  version: "15"
\`\`\`

## 🔧 Post-Installation Setup

### 1. Create Admin User
\`\`\`bash
# Create first admin user
npm run create-admin

# Or manually via database
psql -d realestate_crm -U realestate_user
INSERT INTO users (email, password, role, name) VALUES 
('admin@yourcompany.com', '$hashed_password', 'admin', 'Admin User');
\`\`\`

### 2. Configure Email Templates
\`\`\`bash
# Generate default email templates
npm run setup:emails

# Customize templates in /emails directory
\`\`\`

### 3. Set Up File Storage
\`\`\`bash
# Create uploads directory (local storage)
mkdir -p uploads/{properties,documents,avatars}
chmod 755 uploads/

# Or configure AWS S3 bucket
aws s3 mb s3://your-crm-bucket
aws s3api put-bucket-cors --bucket your-crm-bucket --cors-configuration file://cors.json
\`\`\`

### 4. Configure SSL (Production)
\`\`\`bash
# Using Certbot for Let's Encrypt
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourapp.com

# Or use Cloudflare for SSL termination
\`\`\`

### 5. Set Up Monitoring
\`\`\`bash
# Install monitoring tools
npm install @sentry/nextjs
npx @sentry/wizard -i nextjs

# Configure logging
mkdir logs
pm2 install pm2-logrotate
\`\`\`

## ✅ Verification Steps

### 1. Health Check
\`\`\`bash
# Test application health
curl http://localhost:3000/api/health

# Expected response
{
  "status": "ok",
  "database": "connected",
  "timestamp": "2024-01-15T10:30:00Z"
}
\`\`\`

### 2. Database Connection
\`\`\`bash
# Test database connection
npm run test:db

# Or manually
psql -d realestate_crm -U realestate_user -c "SELECT NOW();"
\`\`\`

### 3. Email Testing
\`\`\`bash
# Test email functionality
npm run test:email -- --to="test@example.com"
\`\`\`

### 4. File Upload Testing
\`\`\`bash
# Test file upload
curl -X POST -F "file=@test-image.jpg" http://localhost:3000/api/upload
\`\`\`

## 🔧 Troubleshooting

### Common Issues

#### Database Connection Issues
\`\`\`bash
# Check PostgreSQL status
sudo systemctl status postgresql

# Check connection
psql -d realestate_crm -U realestate_user -h localhost

# Common fixes
sudo systemctl restart postgresql
sudo ufw allow 5432/tcp
\`\`\`

#### Port Already in Use
\`\`\`bash
# Find process using port 3000
lsof -i :3000

# Kill process
kill -9 <PID>

# Or use different port
PORT=3001 npm run dev
\`\`\`

#### Permission Issues
\`\`\`bash
# Fix file permissions
chmod -R 755 .
chown -R $USER:$USER .

# Fix uploads directory
chmod -R 755 uploads/
\`\`\`

#### Memory Issues
\`\`\`bash
# Increase Node.js memory limit
NODE_OPTIONS="--max_old_space_size=4096" npm run dev

# Or in package.json
"scripts": {
  "dev": "NODE_OPTIONS='--max_old_space_size=4096' next dev"
}
\`\`\`

#### Build Issues
\`\`\`bash
# Clear Next.js cache
rm -rf .next

# Clear node_modules
rm -rf node_modules package-lock.json
npm install

# Update dependencies
npm update
\`\`\`

### Environment-Specific Issues

#### Windows WSL2
\`\`\`bash
# Install WSL2 and Ubuntu
wsl --install Ubuntu

# Set up Node.js in WSL2
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 20
nvm use 20
\`\`\`

#### macOS
\`\`\`bash
# Install Homebrew
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install dependencies
brew install node postgresql redis
brew services start postgresql
brew services start redis
\`\`\`

## 📞 Getting Help

### Documentation Resources
- [Configuration Guide](./configuration.md)
- [API Documentation](./api.md)
- [User Manual](./user-manual.md)

### Support Channels
- **Email**: support@realestate-crm.com
- **Documentation**: https://docs.realestate-crm.com
- **Community Forum**: https://community.realestate-crm.com
- **GitHub Issues**: https://github.com/your-org/real-estate-crm/issues

### Professional Services
- Installation and setup assistance
- Custom configuration and branding
- Data migration services
- Training and onboarding

Contact sales@realestate-crm.com for professional services.

---

Next: [White Label Customization Guide](./white-label.md)
