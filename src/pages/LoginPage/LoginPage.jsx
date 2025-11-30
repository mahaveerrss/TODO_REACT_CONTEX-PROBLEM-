import { useEffect, useState } from "react";
import { login } from "../../hooks/userPageAuth";
import { useGlobalContext } from "../../context/context";
import { setLocalStorage } from "../../hooks/localStorage";
export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const GlobalContext = useGlobalContext();
 const  [isDarkMode,setIsDarkMode] = useState(window.matchMedia("(prefers-color-scheme: dark)").matches)
 let DarkMode = window.matchMedia("(prefers-color-scheme: dark)");
   // Detect system theme
 DarkMode.addEventListener("change", (e) => {
    setIsDarkMode(e.matches);
  });
 
 

  const handleSubmit = (e) => {
    e.preventDefault();
    const trueUser = email.trim().toLowerCase();
    const passwordTrimmed = password.trim();
     
    
    if(!trueUser || !passwordTrimmed){
      alert("Please enter both email and password.");
      return;
    }

    const authenticatedUser = login(trueUser, passwordTrimmed);
    
    GlobalContext.user.setValue(authenticatedUser);
      
     

    setEmail("");
    setPassword("");
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center px-4 transition-colors duration-300 
        ${isDarkMode ? "bg-neutral-900" : "bg-neutral-100"}
      `}
    >
      <div
        className={`w-full max-w-sm p-8 rounded-xl shadow-sm border transition-colors 
        duration-300
        ${isDarkMode ? "bg-neutral-800 border-neutral-700" : "bg-white border-neutral-200"}
      `}
      >
        <h1
          className={`text-3xl font-semibold mb-2 transition-colors 
          ${isDarkMode ? "text-white" : "text-neutral-800"}
        `}
        >
          Welcome back
        </h1>

        <p
          className={`mb-6 transition-colors 
          ${isDarkMode ? "text-neutral-400" : "text-neutral-500"}
        `}
        >
          Sign in to continue to your Todo App
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <div>
            <label
              className={`text-sm block mb-1 
              ${isDarkMode ? "text-neutral-300" : "text-neutral-600"}
            `}
            >
              Email
            </label>

            <input
              type="email"
              value={email}
              placeholder="you@example.com"
              className={`
                w-full px-3 py-2 rounded-lg border transition 
                focus:outline-none focus:ring-2 
                ${isDarkMode 
                  ? "bg-neutral-700 border-neutral-600 text-white focus:ring-neutral-300 placeholder-neutral-400"
                  : "bg-white border-neutral-300 text-neutral-900 focus:ring-black/80"
                }
              `}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Password */}
          <div>
            <label
              className={`text-sm block mb-1 
              ${isDarkMode ? "text-neutral-300" : "text-neutral-600"}
            `}
            >
              Password
            </label>

            <input
              type="password"
              placeholder="••••••••"
              className={`
                w-full px-3 py-2 rounded-lg border transition 
                focus:outline-none focus:ring-2 
                ${isDarkMode 
                  ? "bg-neutral-700 border-neutral-600 text-white focus:ring-neutral-300 placeholder-neutral-400"
                  : "bg-white border-neutral-300 text-neutral-900 focus:ring-black/80"
                }
              `}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className={`
              w-full py-2 rounded-lg text-sm font-medium transition
              ${isDarkMode 
                ? "bg-white text-black hover:bg-neutral-200"
                : "bg-black text-white hover:bg-black/90"}
            `}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
