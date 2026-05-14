# Lytick Backend Setup Guide

## What's Been Created

✅ **Backend Server** (`server.js`) - Node.js/Express server that handles:
- Serving the waitlist page
- Receiving waitlist submissions via API
- Storing data in MySQL database
- Preventing duplicate emails

✅ **Frontend Updated** (`waitlist.html`) - Form now sends data to backend instead of just logging it

✅ **Database Table** - Ready to be created in your MySQL database

## Setup Steps

### 1. Add Your Database Password
Edit the `.env` file and replace `YOUR_PASSWORD_HERE` with your actual database password:

```
DB_PASSWORD=your_actual_password_here
```

### 2. Create the Database Table
Connect to your MySQL database at `mysql43.unoeuro.com` using:
- **Host**: mysql43.unoeuro.com
- **Username**: lytick_ai
- **Database**: lytick_ai_db

Then run the SQL from `setup-database.sql`:

```sql
CREATE TABLE IF NOT EXISTS waitlist (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_created_at (created_at)
);
```

You can use:
- **MySQL Workbench** - Free tool for managing MySQL
- **PhpMyAdmin** - Often included with hosting
- **Command line**: `mysql -h mysql43.unoeuro.com -u lytick_ai -p lytick_ai_db < setup-database.sql`

### 3. Install Dependencies
```bash
cd /Users/oliversikker/Desktop/Andet/Lytick
npm install
```

### 4. Start the Server
```bash
npm start
```

The server will run on `http://localhost:3000`

### 5. Test It
1. Open `http://localhost:3000` in your browser
2. Submit the waitlist form with a test email
3. You should see "Thanks! Check your email for confirmation"
4. Data will be saved in your MySQL database

## API Endpoints

### Submit to Waitlist
```
POST /api/waitlist
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com"
}
```

Response on success:
```json
{
  "success": true,
  "message": "Successfully added to waitlist",
  "id": 1
}
```

### Get All Waitlist Signups (Admin)
```
GET /api/waitlist
```

Returns array of all signups with creation dates.

## Production Deployment

When you're ready to deploy:

1. **Environment Variables** - Use a `.env.production` file or your hosting provider's config
2. **Database** - Already set up at simply.com
3. **Server** - Can deploy to Heroku, Railway, Render, or any Node.js host
4. **SSL** - Use HTTPS when in production

## Troubleshooting

**"Cannot connect to database"**
- Check password is correct in `.env`
- Verify IP isn't blocked by MySQL host
- Check database host is accessible from your location

**"Table doesn't exist"**
- Run the setup-database.sql script to create it

**"Port already in use"**
- Change PORT in `.env` to something else like 3001

**"npm install fails"**
- Update Node.js: `node --version` should be 14+
- Delete `package-lock.json` and try again
