# ⚛️ React Router – Client-Side Routing

A multi-page React app showing **client-side routing** with **react-router-dom**, styled with **Tailwind CSS**. Built as part of my **Front-End Development Internship at QSkill** (Slab 1, Task 3).

## ✨ Features
- Navbar with `NavLink` (active link is highlighted)
- Pages: Home, About, Users, Contact
- Dynamic route `/users/:id` using `useParams`
- Back button using `useNavigate`
- 404 "Page Not Found" route for unknown URLs
- Pages change without reloading the browser

## 🧭 Routes
| Path | Page |
|------|------|
| `/` | Home |
| `/about` | About |
| `/users` | Users list |
| `/users/:id` | User details (dynamic) |
| `/contact` | Contact |
| `*` | 404 Not Found |

## 🛠️ Tech Stack
- React (Create React App)
- React Router (react-router-dom)
- Tailwind CSS

## 🚀 Run Locally
1. Install packages:
   ```bash
   npm install
   ```
2. Start the app:
   ```bash
   npm start
   ```
3. Open http://localhost:3000

## 👩‍💻 Author
Roshni Shelke