# AntiGravity – AI Based Employee Performance Analytics & Recommendation System

A full-stack MERN application that helps organizations track employee performance and get AI-powered recommendations.

---

## 🗂 Project Structure

```
AIFSD_ESE/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── employeeController.js
│   │   └── aiController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Employee.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── employeeRoutes.js
│   │   └── aiRoutes.js
│   ├── .env
│   └── server.js
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   └── Navbar.js
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Signup.js
    │   │   ├── EmployeeForm.js
    │   │   ├── EmployeeList.js
    │   │   └── AIRecommendation.js
    │   ├── services/
    │   │   └── api.js
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    └── package.json
```

---

## ⚙️ Installation & Setup

### 1. Clone or Download the Project

```bash
git clone https://github.com/your-username/AIFSD_ESE.git
cd AIFSD_ESE
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:

```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/antigravity
JWT_SECRET=your_jwt_secret_key
OPENROUTER_API_KEY=your_openrouter_api_key
```

### 3. Setup Frontend

```bash
cd ../frontend
npm install
```

---

## ▶️ Running the Project

### Start Backend (from `backend/` folder)

```bash
npm run dev
```

Backend runs at: `http://localhost:5000`

### Start Frontend (from `frontend/` folder)

```bash
npm start
```

Frontend runs at: `http://localhost:3000`

---

## 🔑 API Endpoints

| Method | Endpoint               | Description              | Auth |
|--------|------------------------|--------------------------|------|
| POST   | /api/auth/signup       | Register new user        | No   |
| POST   | /api/auth/login        | Login user               | No   |
| GET    | /api/employees         | Get all employees        | Yes  |
| POST   | /api/employees         | Add new employee         | Yes  |
| GET    | /api/employees/search  | Search employees         | Yes  |
| PUT    | /api/employees/:id     | Update employee          | Yes  |
| DELETE | /api/employees/:id     | Delete employee          | Yes  |
| POST   | /api/ai/recommend      | Get AI recommendation    | Yes  |

---

## 🧪 Sample API Testing (Postman / curl)

### Signup
```
POST http://localhost:5000/api/auth/signup
Body: { "name": "Admin", "email": "admin@test.com", "password": "123456" }
```

### Login
```
POST http://localhost:5000/api/auth/login
Body: { "email": "admin@test.com", "password": "123456" }
```

### Add Employee (with Bearer Token)
```
POST http://localhost:5000/api/employees
Headers: Authorization: Bearer <token>
Body: {
  "name": "John Doe",
  "email": "john@example.com",
  "department": "Engineering",
  "skills": ["React", "Node.js"],
  "performanceScore": 85,
  "yearsOfExperience": 3
}
```

### Get AI Recommendation (with Bearer Token)
```
POST http://localhost:5000/api/ai/recommend
Headers: Authorization: Bearer <token>
Body: { "employeeId": "<employee_id>" }
```

---

## 🚀 Deployment on Render

### Backend Deployment
1. Push code to GitHub
2. Go to [render.com](https://render.com) → New → Web Service
3. Connect your GitHub repo
4. Set **Root Directory** to `backend`
5. Build Command: `npm install`
6. Start Command: `node server.js`
7. Add environment variables (MONGO_URI, JWT_SECRET, OPENROUTER_API_KEY)

### Frontend Deployment
1. Go to Render → New → Static Site
2. Connect the same GitHub repo
3. Set **Root Directory** to `frontend`
4. Build Command: `npm run build`
5. Publish Directory: `build`
6. Add environment variable: `REACT_APP_API_URL=https://your-backend.onrender.com`

---

## 📤 GitHub Upload Steps

```bash
git init
git add .
git commit -m "Initial commit - AntiGravity MERN Project"
git branch -M main
git remote add origin https://github.com/your-username/AIFSD_ESE.git
git push -u origin main
```

---

## 🛠 Tech Stack

- **Frontend**: React.js, Axios, Plain CSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB, Mongoose
- **Auth**: JWT + bcrypt
- **AI**: OpenRouter API (OpenAI compatible)
