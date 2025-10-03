import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../app/AuthSlice/AuthSlice';

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const token = useSelector((state) => state.auth.token);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login"); // redirect to login after logout
  };

  return (
    <header className="bg-white py-4 shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="text-2xl font-bold text-gray-800">
            <NavLink
              to="/"
              className="hover:text-orange-500 transition-colors duration-200"
            >
              Dashboard
            </NavLink>
          </div>

          {/* Centered AllAnime button */}
          {token && (
            <div className="flex-1 flex justify-center">
              <NavLink
                to="/allanime"
                className={({ isActive }) =>
                  `py-2 px-4 rounded-full transition-colors duration-200 flex items-center justify-center ${
                    isActive
                      ? "bg-orange-500 text-white"
                      : "bg-orange-100 text-orange-500 hover:bg-orange-200"
                  }`
                }
              >
                All Anime
              </NavLink>
            </div>
          )}

          {/* Navigation / Logout */}
          <nav>
            <ul className="flex space-x-4">
              {token ? (
                <li>
                  <button
                    onClick={handleLogout}
                    className="py-2 px-4 rounded-full transition-colors duration-200 bg-orange-500 text-white hover:bg-orange-600 flex items-center justify-center"
                  >
                    Logout
                  </button>
                </li>
              ) : (
                <>
                  <li>
                    <NavLink
                      to="/login"
                      className={({ isActive }) =>
                        `py-2 px-4 rounded-full transition-colors duration-200 hover:bg-orange-100 hover:text-orange-500 ${
                          isActive ? "bg-orange-500 text-white" : "text-gray-700"
                        }`
                      }
                    >
                      Login
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/register"
                      className={({ isActive }) =>
                        `py-2 px-4 rounded-full transition-colors duration-200 hover:bg-orange-100 hover:text-orange-500 ${
                          isActive ? "bg-orange-500 text-white" : "text-gray-700"
                        }`
                      }
                    >
                      Register
                    </NavLink>
                  </li>
                </>
              )}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
