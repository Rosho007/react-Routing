import { BrowserRouter, Routes, Route, NavLink, Link, useParams, useNavigate } from "react-router-dom";

// ---------- Navbar ----------
function Navbar() {
  const linkClass = ({ isActive }) =>
    isActive
      ? "text-white bg-pink-600 px-4 py-2 rounded-full"
      : "text-pink-600 hover:bg-pink-100 px-4 py-2 rounded-full";

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-4xl mx-auto flex items-center justify-between p-4">
        <h1 className="text-xl font-bold text-pink-600">⚛️ React Router</h1>
        <div className="flex gap-2">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
          <NavLink to="/users" className={linkClass}>Users</NavLink>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
        </div>
      </div>
    </nav>
  );
}

// ---------- Pages ----------
function Card({ children }) {
  return (
    <div className="max-w-4xl mx-auto mt-8 bg-white p-8 rounded-3xl shadow-xl">
      {children}
    </div>
  );
}

function Home() {
  return (
    <Card>
      <h2 className="text-3xl font-bold text-pink-600 mb-4">🏠 Home</h2>
      <p className="text-gray-700">
        Welcome! This app shows <b>client-side routing</b> with React Router.
        Click the links above — the page changes without reloading the browser.
      </p>
    </Card>
  );
}

function About() {
  return (
    <Card>
      <h2 className="text-3xl font-bold text-pink-600 mb-4">ℹ️ About</h2>
      <p className="text-gray-700">
        Built with React, React Router (react-router-dom) and Tailwind CSS as
        part of my Front-End Development Internship at QSkill.
      </p>
    </Card>
  );
}

const users = [
  { id: 1, name: "Aarav", role: "Frontend Developer" },
  { id: 2, name: "Priya", role: "UI Designer" },
  { id: 3, name: "Rohan", role: "Backend Developer" },
];

function Users() {
  return (
    <Card>
      <h2 className="text-3xl font-bold text-pink-600 mb-4">👥 Users</h2>
      <p className="text-gray-700 mb-4">Click a user to open their page (dynamic route):</p>
      <ul className="space-y-2">
        {users.map((u) => (
          <li key={u.id}>
            <Link to={`/users/${u.id}`} className="block p-3 rounded-xl bg-pink-50 hover:bg-pink-100 text-pink-700">
              {u.name}
            </Link>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = users.find((u) => u.id === Number(id));

  if (!user) return <NotFound />;

  return (
    <Card>
      <h2 className="text-3xl font-bold text-pink-600 mb-4">👤 {user.name}</h2>
      <p className="text-gray-700 mb-6">Role: {user.role} (User ID: {user.id})</p>
      <button
        onClick={() => navigate(-1)}
        className="bg-pink-600 hover:bg-pink-700 text-white px-6 py-2 rounded-full"
      >
        ← Back
      </button>
    </Card>
  );
}

function Contact() {
  return (
    <Card>
      <h2 className="text-3xl font-bold text-pink-600 mb-4">📞 Contact</h2>
      <p className="text-gray-700">Email: example@email.com</p>
    </Card>
  );
}

function NotFound() {
  return (
    <Card>
      <h2 className="text-3xl font-bold text-pink-600 mb-4">404 – Page Not Found</h2>
      <Link to="/" className="text-pink-600 underline">Go back Home</Link>
    </Card>
  );
}

// ---------- App with Routes ----------
function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-pink-100 pb-10">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/users" element={<Users />} />
          <Route path="/users/:id" element={<UserDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;