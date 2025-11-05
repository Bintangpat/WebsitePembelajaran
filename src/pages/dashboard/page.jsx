import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>
          Anda belum login. Silakan{" "}
          <a href="/auth/signin" className="text-blue-500">
            Sign In
          </a>
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-semibold mb-4">
          Selamat datang, <span className="text-blue-600">{user.name}</span>!
        </h2>
        <p className="text-gray-600">Email: {user.email}</p>
        <button
          onClick={logout}
          className="mt-6 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Logout
        </button>
        <section className="container h-auto bg-neutral-900 ">
          <div className="w-full h-screen bg-white rounded-b-[25%]">
            <Link to="/batch">
              <button className="w-50 h-50 bg-amber-300 rounded-md cursor-pointer">
                click to batch
              </button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
