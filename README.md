# Calorie Counter Backend

A robust, production-ready backend API for tracking daily calorie intake with enterprise-grade authentication and security features.

## Features

### Authentication

- **User Registration**: Email and username validation with strong password requirements
- **Secure Login**: Brute-force protection with account lockout after 5 failed attempts (30-minute lockout)
- **JWT Tokens**: Access tokens (15 minutes) and refresh tokens (7 days) for secure session management
- **Password Management**: Change password with current password verification
- **Profile Management**: Update user information and daily calorie goals
- **Account Security**: Email verification, password reset tokens, and inactive account tracking

### Food Tracking

- **Add Food Entries**: Log meals with calories and detailed macro information (protein, carbs, fats)
- **Daily Intake**: View total calories and macros for the day with goal tracking
- **Food History**: Browse all past entries with pagination
- **Weekly Statistics**: Get weekly calorie trends and daily summaries
- **Update/Delete**: Modify or remove food entries
- **Meal Categories**: Organize entries as breakfast, lunch, dinner, or snack
- **Custom Notes**: Add notes to each food entry

### **Macro Breakdown Reports** _(Documented Feature)_

Users can request detailed nutritional breakdown reports showing daily macro percentages (protein %, carbs %, fats %) and visualize macro distribution trends over time to help optimize their nutritional intake for fitness goals.

### Security Features

- **Rate Limiting**: Request rate limiting to prevent abuse
- **Helmet Security**: HTTP headers protection
- **CORS Support**: Configurable cross-origin resource sharing
- **Password Hashing**: bcrypt with 12-salt rounds
- **Input Validation**: Joi schema validation for all endpoints
- **Account Lockout**: Automatic lockout after multiple failed login attempts
- **Token Security**: Refresh token rotation and expiration handling

## API Endpoints

### Authentication Endpoints

#### Register User

```
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "username": "john_doe",
  "password": "SecurePass123!",
  "firstName": "John",
  "lastName": "Doe"
}

Response: 201
{
  "message": "User registered successfully",
  "user": {
    "id": "...",
    "email": "user@example.com",
    "username": "john_doe",
    "firstName": "John",
    "lastName": "Doe"
  },
  "accessToken": "...",
  "refreshToken": "..."
}
```

#### Login

```
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePass123!"
}

Response: 200
{
  "message": "Login successful",
  "user": { ... },
  "accessToken": "...",
  "refreshToken": "..."
}
```

#### Refresh Access Token

```
POST /api/auth/refresh-token
Content-Type: application/json

{
  "refreshToken": "..."
}

Response: 200
{
  "accessToken": "...",
  "refreshToken": "..."
}
```

#### Logout

```
POST /api/auth/logout
Authorization: Bearer <accessToken>

Response: 200
{
  "message": "Logout successful"
}
```

#### Change Password

```
POST /api/auth/change-password
Authorization: Bearer <accessToken>
Content-Type: application/json

{
  "currentPassword": "SecurePass123!",
  "newPassword": "NewSecurePass123!"
}

Response: 200
{
  "message": "Password changed successfully"
}
```

#### Get Profile

```
GET /api/auth/profile
Authorization: Bearer <accessToken>

Response: 200
{
  "user": {
    "id": "...",
    "email": "user@example.com",
    "username": "john_doe",
    "firstName": "John",
    "lastName": "Doe",
    "dailyGoal": 2000,
    "isEmailVerified": false,
    "lastLoginAt": "2025-12-09T10:30:00Z",
    "createdAt": "2025-12-09T09:00:00Z"
  }
}
```

#### Update Profile

```
PUT /api/auth/profile
Authorization: Bearer <accessToken>
Content-Type: application/json

{
  "firstName": "Jonathan",
  "lastName": "Smith",
  "dailyGoal": 2500
}

Response: 200
{
  "message": "Profile updated successfully",
  "user": { ... }
}
```

### Food Tracking Endpoints

#### Add Food Entry

```
POST /api/foods
Authorization: Bearer <accessToken>
Content-Type: application/json

{
  "name": "Grilled Chicken Breast",
  "calories": 165,
  "protein": 31,
  "carbs": 0,
  "fats": 3.6,
  "servingSize": "100g",
  "mealType": "lunch",
  "date": "2025-12-09",
  "notes": "With olive oil"
}

Response: 201
{
  "message": "Food entry added successfully",
  "food": { ... }
}
```

#### Get Daily Intake

```
GET /api/foods/daily?date=2025-12-09
Authorization: Bearer <accessToken>

Response: 200
{
  "date": "2025-12-09",
  "foods": [ ... ],
  "totals": {
    "calories": 1850,
    "protein": 120,
    "carbs": 150,
    "fats": 65
  },
  "goal": 2000,
  "remaining": 150,
  "percentageOfGoal": 92.5
}
```

#### Get Food History

```
GET /api/foods/history?limit=30&skip=0
Authorization: Bearer <accessToken>

Response: 200
{
  "foods": [ ... ],
  "pagination": {
    "total": 245,
    "limit": 30,
    "skip": 0,
    "hasMore": true
  }
}
```

#### Get Weekly Statistics

```
GET /api/foods/weekly-stats
Authorization: Bearer <accessToken>

Response: 200
{
  "stats": {
    "2025-12-03": { "calories": 2100, "entries": 4 },
    "2025-12-04": { "calories": 1950, "entries": 3 },
    ...
    "2025-12-09": { "calories": 1850, "entries": 3 }
  }
}
```

#### Update Food Entry

```
PUT /api/foods/:foodId
Authorization: Bearer <accessToken>
Content-Type: application/json

{
  "calories": 180,
  "protein": 32
}

Response: 200
{
  "message": "Food entry updated successfully",
  "food": { ... }
}
```

#### Delete Food Entry

```
DELETE /api/foods/:foodId
Authorization: Bearer <accessToken>

Response: 200
{
  "message": "Food entry deleted successfully"
}
```

## Installation

1. Clone the repository

```bash
git clone <repository-url>
cd calorie-counter-backend
```

2. Install dependencies

```bash
npm install
```

3. Create `.env` file from `.env.example`

```bash
cp .env.example .env
```

4. Update `.env` with your configuration

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/calorie-counter
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_REFRESH_SECRET=your_super_secret_refresh_key_change_this_in_production
JWT_EXPIRATION=15m
JWT_REFRESH_EXPIRATION=7d
NODE_ENV=development
```

5. Ensure MongoDB is running

```bash
# On Windows with WSL, you can use Docker or local MongoDB
docker run -d -p 27017:27017 mongo
```

6. Start the server

```bash
npm start        # Production
npm run dev      # Development with nodemon
```

## Password Requirements

- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character (@, $, !, %, \*, ?, &)

## Authentication Flow

1. **Register**: Create account → Receive access & refresh tokens
2. **Login**: Authenticate with email/password → Receive tokens
3. **Access Protected Routes**: Include `Authorization: Bearer <accessToken>` header
4. **Token Expiration**: Use refresh token to get new access token
5. **Logout**: Optionally log out (tokens become invalid on frontend)

## Rate Limiting

- **Auth Endpoints**: 5 requests per 15 minutes
- **General Endpoints**: 100 requests per 15 minutes

## Security Features

- Account lockout after 5 failed login attempts (30 minutes)
- Password hashing with bcryptjs (12-salt rounds)
- JWT token-based authentication
- Request validation with Joi schemas
- CORS protection with configurable origins
- Helmet for HTTP security headers
- Rate limiting to prevent abuse

## Database Schema

### User Collection

- `email`: Unique email address
- `username`: Unique username
- `password`: Hashed password
- `firstName`, `lastName`: User names
- `dailyGoal`: Daily calorie goal (default: 2000)
- `isEmailVerified`: Email verification status
- `isActive`: Account active status
- `lastLoginAt`: Last login timestamp
- `loginAttempts`: Failed login counter
- `lockUntil`: Account lockout expiration
- `timestamps`: Created and updated dates

### Food Collection

- `userId`: Reference to User
- `name`: Food item name
- `calories`: Calorie count
- `protein`, `carbs`, `fats`: Macro nutrients
- `servingSize`: Serving size description
- `mealType`: breakfast, lunch, dinner, or snack
- `date`: Entry date
- `notes`: Optional notes
- `isCustom`: Whether it's custom-added
- `timestamps`: Created and updated dates

## Error Handling

All endpoints return appropriate HTTP status codes:

- `200`: Success
- `201`: Resource created
- `400`: Bad request / validation error
- `401`: Unauthorized / invalid credentials
- `403`: Forbidden / account inactive
- `404`: Resource not found
- `409`: Conflict (email/username exists)
- `429`: Too many requests (rate limited)
- `500`: Server error

## Development

Run tests:

```bash
npm test
```

## License

MIT

## Support

For issues or questions, please contact the development team.
