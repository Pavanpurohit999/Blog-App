import { useState } from "react";
import "./App.css";
import conf from "./config/config";
import { useDispatch } from "react-redux";
import authService from "./appwrite/auth";
import { useEffect } from "react";
import { login, logout } from "./store/authSlice";
import { Header, Footer } from "./components";
import { Outlet } from "react-router-dom";

function App() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  // ✅ should show correct ID

  useEffect(() => {
    authService
      .getCurrentUser()
      .then((userData) => {
        if (userData) {
          dispatch(login(userData));
        } else {
          dispatch(logout());
        }
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return !loading ?
      <div className="min-h-screen flex flex-wrap content-between bg-gray-400 text-center p-5">
        <div className="w-full block p-4">
          <Header />
          <main className="my-4">
            <Outlet />
          </main>

          <Footer />
        </div>
      </div>
    : null;
}

export default App;
