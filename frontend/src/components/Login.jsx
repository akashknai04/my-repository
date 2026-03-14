import { useState } from "react";
import Dashboard from "./Dashboard";

export default function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  const handleLogin = () => {
    if (username === "akash" && password === "admin@123") {
      setLoggedIn(true);
    } else {
      alert("Invalid Username or Password ❌");
    }
  };

  if (loggedIn) {
    return <Dashboard />;
  }

  return (
    <div className="h-screen flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1501785888041-af3ef285b470')] bg-cover">
      
      <div className="backdrop-blur-lg bg-white/10 border border-white/20 p-10 rounded-xl w-80 text-white text-center">
        
        <h2 className="text-2xl mb-6 font-semibold">Login</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e)=>setUsername(e.target.value)}
          className="w-full mb-3 p-2 rounded-full bg-white/20 outline-none placeholder-white"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          className="w-full mb-3 p-2 rounded-full bg-white/20 outline-none placeholder-white"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-white text-black py-2 rounded-full font-bold hover:bg-gray-200"
        >
          Submit
        </button>

      </div>
    </div>
  )
}