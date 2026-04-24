# EC2 Deployment

This project now builds into a deployable `dist/` folder.

## 1. Build locally

```bash
npm run build
```

## 2. Copy the deployment files to EC2

Copy the generated `dist/` folder to your server:

```bash
scp -r dist ubuntu@YOUR_EC2_PUBLIC_IP:/home/ubuntu/node-ecommerce-app
scp ecosystem.config.cjs ubuntu@YOUR_EC2_PUBLIC_IP:/home/ubuntu/node-ecommerce-app
```

If you prefer, you can also clone the repo on EC2 and run the build there.

## 3. Connect to EC2

```bash
ssh ubuntu@YOUR_EC2_PUBLIC_IP
cd /home/ubuntu/node-ecommerce-app/dist
```

## 4. Create environment variables

Create a `.env` file inside `dist/`:

```bash
nano .env
```

Use values like this:

```env
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=8001
AWS_ACCESS_KEY_ID=your_aws_access_key
AWS_SECRET_ACCESS_KEY=your_aws_secret_key
AWS_REGION=ap-south-1
AWS_BUCKET_NAME=your_bucket_name
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```

## 5. Install production dependencies

```bash
npm install --omit=dev
```

## 6. Start with PM2

From `/home/ubuntu/node-ecommerce-app`:

```bash
cd /home/ubuntu/node-ecommerce-app
npm install -g pm2
pm2 start ecosystem.config.cjs --env production
pm2 save
pm2 startup
```

Run the command printed by `pm2 startup` to enable boot-time restart.

## 7. Useful PM2 commands

```bash
pm2 status
pm2 logs node-ecommerce-app
pm2 restart node-ecommerce-app
pm2 stop node-ecommerce-app
```

## 8. Security group

Make sure your EC2 security group allows:

- port `22` for SSH
- your app port such as `8001`, or
- port `80/443` if you place Nginx in front

## 9. Recommended production setup

For a public API, place Nginx in front of the Node app and proxy traffic to `localhost:8001`.

## 10. Important note

Do not commit real secrets to git. If your AWS keys or database credentials were ever committed or shared, rotate them before production use.
