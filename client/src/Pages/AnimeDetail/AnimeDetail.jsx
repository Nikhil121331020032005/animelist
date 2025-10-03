import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useSelector } from "react-redux";

export default function AnimeDetail() {
  const { id } = useParams(); // anime id from URL
  const [anime, setAnime] = useState(null);
  const [loading, setLoading] = useState(true);
  const token = useSelector((state) => state.auth.token);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAnime = async () => {
      try {
        const res = await axios.post(
          "https://graphql.anilist.co",
          {
            query: `
              query ($id: Int) {
                Media(id: $id, type: ANIME) {
                  id
                  title {
                    romaji
                    english
                  }
                  coverImage { large }
                  bannerImage
                  description
                  episodes
                  genres
                  averageScore
                  status
                }
              }
            `,
            variables: { id: parseInt(id) },
          }
        );
        setAnime(res.data.data.Media);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };
    fetchAnime();
  }, [id]);

  const handleAddToDashboard = async (status) => {
    if (!token) return alert("Please login first!");
    try {
      await axios.post(
        "http://localhost:5001/api/userAnime",
        {
          animeId: anime.id,
          title: anime.title.english || anime.title.romaji,
          poster: anime.coverImage?.large,
          status,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(`${anime.title.english || anime.title.romaji} added to ${status}`);
    } catch (err) {
      console.error(err);
      alert("Failed to add anime. Try again.");
    }
  };

  if (loading) return <p className="text-center mt-4">Loading...</p>;
  if (!anime) return <p className="text-center mt-4">Anime not found</p>;

  return (
    <div className="p-6 max-w-4xl mx-auto bg-white rounded-lg shadow-md">
      <img
        src={anime.bannerImage || anime.coverImage.large}
        alt={anime.title.romaji}
        className="w-full h-64 object-cover rounded-md mb-4"
      />
      <h1 className="text-2xl font-bold mb-2">
        {anime.title.english || anime.title.romaji}
      </h1>
      <p className="text-sm text-gray-500 mb-2">
        Genres: {anime.genres.join(", ")}
      </p>
      <p className="text-sm text-gray-600 mb-2">
        Episodes: {anime.episodes || "?"} | Score: {anime.averageScore || "N/A"} | Status: {anime.status}
      </p>
      <p
        className="text-gray-700 mb-4"
        dangerouslySetInnerHTML={{ __html: anime.description }}
      />
      <div className="flex gap-2">
        {["watching", "will-watch", "watched"].map((status) => (
          <button
            key={status}
            onClick={() => handleAddToDashboard(status)}
            className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 text-sm"
          >
            {status}
          </button>
        ))}
      </div>
      <button
        className="mt-4 text-gray-500 underline"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>
    </div>
  );
}
