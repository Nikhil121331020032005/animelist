import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

export default function Dashboard() {
  const [userAnime, setUserAnime] = useState([]);
  const [activeTab, setActiveTab] = useState("watching"); // default active tab
  const token = useSelector((state) => state.auth.token);

  useEffect(() => {
    const fetchUserAnime = async () => {
      if (!token) return;
      try {
        const res = await axios.get("http://localhost:5001/api/userAnime", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUserAnime(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchUserAnime();
  }, [token]);

  const sections = ["watching", "will-watch", "watched"];

  const handleDelete = async (id) => {
    if (!token) return;
    try {
      await axios.delete(`http://localhost:5001/api/userAnime/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUserAnime(userAnime.filter((anime) => anime._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete anime.");
    }
  };

  return (
    <div className="p-4">
      {/* Horizontal Section Tabs */}
      <div className="flex gap-4 mb-6 justify-center">
        {sections.map((section) => (
          <button
            key={section}
            onClick={() => setActiveTab(section)}
            className={`px-4 py-2 rounded-full font-semibold transition-colors duration-200 ${
              activeTab === section
                ? "bg-blue-500 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {section.replace("-", " ").toUpperCase()}
          </button>
        ))}
      </div>

      {/* Anime Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {userAnime.filter((a) => a.status === activeTab).length > 0 ? (
          userAnime
            .filter((a) => a.status === activeTab)
            .map((anime) => (
              <div key={anime._id} className="border p-2 rounded-md relative">
                <img
                  src={anime.poster}
                  alt={anime.title}
                  className="w-full h-48 object-cover rounded-md mb-2"
                />
                <h3 className="font-bold text-sm truncate">{anime.title}</h3>
                <button
                  onClick={() => handleDelete(anime._id)}
                  className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 text-xs rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            ))
        ) : (
          <p className="col-span-full text-center text-gray-500">
            No anime in this section.
          </p>
        )}
      </div>
    </div>
  );
}



