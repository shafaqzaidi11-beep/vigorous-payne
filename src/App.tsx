import React, { useState, useEffect } from "react";
import "./styles.css";

// ----- Types -----
type CategoryId = "room" | "mess" | "library" | "hangout" | "bike" | "coaching";
type Item = { title: string; desc: string };

// ----- Categories with icons -----
const categories: { id: CategoryId; label: string }[] = [
  { id: "room", label: "🏠 Room Rent" },
  { id: "mess", label: "🍴 Mess / Tiffin" },
  { id: "library", label: "📚 Library Centre" },
  { id: "hangout", label: "☕ Hangout Points" },
  { id: "bike", label: "🏍 Bike Rental" },
  { id: "coaching", label: "🎓 Coaching Centre" },
];

// ----- Data -----
const data: Record<CategoryId, Item[]> = {
  room: [
    { title: "Room A", desc: "Near college, 2 sharing, ₹5000/month" },
    { title: "Room B", desc: "Single room, ₹7000/month" },
  ],
  mess: [
    { title: "Mess 1", desc: "Veg meals, ₹2500/month" },
    { title: "Mess 2", desc: "Veg + Non-veg, ₹3500/month" },
  ],
  library: [
    { title: "City Library", desc: "Open 9am–9pm" },
    { title: "Study Point", desc: "Open 24/7" },
  ],
  hangout: [
    { title: "Cafe 1", desc: "Best coffee" },
    { title: "Park", desc: "Peaceful environment" },
  ],
  bike: [
    { title: "Bike Rental A", desc: "₹500/day" },
    { title: "Bike Rental B", desc: "₹400/day" },
  ],
  coaching: [
    { title: "Allen Institute", desc: "IIT/JEE, NEET Coaching" },
    { title: "Resonance", desc: "Engineering & Medical prep" },
    { title: "Career Point", desc: "Affordable fees, great mentors" },
  ],
};

// ----- Login -----
type LoginProps = { onLogin: () => void; onSignup: () => void };

const Login: React.FC<LoginProps> = ({ onLogin, onSignup }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const found = users.find(
      (u: any) => u.email === email && u.password === password
    );
    if (found) {
      onLogin();
    } else {
      alert("Invalid credentials!");
    }
  };

  return (
    <div className="card">
      <h2>Student Login</h2>
      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
      <p>
        Don’t have an account?{" "}
        <span className="link" onClick={onSignup}>
          Signup
        </span>
      </p>
    </div>
  );
};

// ----- Signup -----
type SignupProps = { onBack: () => void };

const Signup: React.FC<SignupProps> = ({ onBack }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = () => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Account created! Please login.");
    onBack();
  };

  return (
    <div className="card">
      <h2>Create Account</h2>
      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleSignup}>Signup</button>
      <p>
        Already have an account?{" "}
        <span className="link" onClick={onBack}>
          Login
        </span>
      </p>
    </div>
  );
};

// ----- Home -----
type HomeProps = { onLogout: () => void };

const Home: React.FC<HomeProps> = ({ onLogout }) => {
  const [selected, setSelected] = useState<CategoryId | null>(null);
  const [dark, setDark] = useState(false);
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState<Item[]>([]);

  useEffect(() => {
    const savedDark = localStorage.getItem("dark") === "true";
    setDark(savedDark);
  }, []);

  useEffect(() => {
    localStorage.setItem("dark", String(dark));
  }, [dark]);

  const items: Item[] = selected ? data[selected] : [];
  const filteredData = items.filter((item) =>
    (item.title + item.desc).toLowerCase().includes(search.toLowerCase())
  );

  const toggleFavorite = (item: Item) => {
    if (favorites.find((f) => f.title === item.title)) {
      setFavorites(favorites.filter((f) => f.title !== item.title));
    } else {
      setFavorites([...favorites, item]);
    }
  };

  return (
    <div className={dark ? "dark" : ""}>
      <div className="topbar">
        <button onClick={onLogout}>Logout</button>
        <button onClick={() => setDark(!dark)}>
          {dark ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      <h2>Categories</h2>
      <div className="categories">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className={`card ${selected === cat.id ? "active" : ""}`}
            onClick={() => {
              setSelected(cat.id);
              setSearch("");
            }}
          >
            {cat.label}
          </div>
        ))}
      </div>

      {selected && (
        <div className="list">
          <h3>{categories.find((c) => c.id === selected)?.label}</h3>
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-box"
          />

          {filteredData.length > 0 ? (
            filteredData.map((item, i) => (
              <div key={i} className="card">
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
                <button onClick={() => toggleFavorite(item)}>
                  {favorites.find((f) => f.title === item.title)
                    ? "⭐ Remove Favorite"
                    : "☆ Add Favorite"}
                </button>
              </div>
            ))
          ) : (
            <p>No results found</p>
          )}
        </div>
      )}

      {favorites.length > 0 && (
        <div className="list">
          <h3>⭐ Your Favorites</h3>
          {favorites.map((f, i) => (
            <div key={i} className="card">
              <h4>{f.title}</h4>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ----- Main App -----
const App: React.FC = () => {
  const [page, setPage] = useState<"login" | "signup" | "home">("login");

  return (
    <div className="App">
      {page === "login" && (
        <Login
          onLogin={() => setPage("home")}
          onSignup={() => setPage("signup")}
        />
      )}
      {page === "signup" && <Signup onBack={() => setPage("login")} />}
      {page === "home" && <Home onLogout={() => setPage("login")} />}
    </div>
  );
};

export default App;
