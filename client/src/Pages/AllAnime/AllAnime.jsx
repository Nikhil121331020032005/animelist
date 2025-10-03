// src/pages/AllAnime.jsx
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAnilistAnime,
  setSearch,
  setGenre,
} from "../../app/AnimeSlice/AnimeSlice";
import axios from "axios";
import { Link } from "react-router-dom"; // for AnimeDetail navigation

export default function AllAnime() {
  const dispatch = useDispatch();
  const { animeList, loading, error, pageInfo, search, genre } = useSelector(
    (state) => state.anime
  );
  const token = useSelector((state) => state.auth.token);

  useEffect(() => {
    dispatch(fetchAnilistAnime({ page: 1, perPage: 20, search, genre }));
  }, [dispatch, search, genre]);

  const handleAddToDashboard = async (anime, status) => {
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

  return (
    <div className="p-6">
      {/* Search + Genre Filters */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
        <input
          type="text"
          placeholder="Search anime..."
          value={search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
          className="border p-2 rounded w-full sm:w-1/2"
        />
        <select
          value={genre}
          onChange={(e) => dispatch(setGenre(e.target.value))}
          className="border p-2 rounded"
        >
          <option value="">All Genres</option>
          <option value="Action">Action</option>
          <option value="Adventure">Adventure</option>
          <option value="Comedy">Comedy</option>
          <option value="Drama">Drama</option>
          <option value="Fantasy">Fantasy</option>
          <option value="Horror">Horror</option>
          <option value="Romance">Romance</option>
          <option value="Sci-Fi">Sci-Fi</option>
        </select>
      </div>

      {/* Loading / Error */}
      {loading && <p className="text-blue-600">Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {/* Anime Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {animeList?.length > 0 ? (
          animeList.map((anime) => (
            <div
              key={anime.id}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-3"
            >
              {/* Wrap image + title in Link to AnimeDetail */}
              <Link to={`/anime/${anime.id}`} className="cursor-pointer">
                <img
                  src={anime.coverImage?.large}
                  alt={anime.title?.romaji}
                  className="w-full h-60 object-cover rounded-md mb-3"
                />
                <h3 className="font-bold text-sm truncate">
                  {anime.title.english || anime.title.romaji}
                </h3>
              </Link>
              <p className="text-xs text-gray-500">
                {anime.genres?.slice(0, 2).join(", ")}
              </p>
              <p className="text-xs text-gray-600">
                Episodes: {anime.episodes || "?"} | Score: {anime.averageScore || "N/A"}
              </p>

              {/* Add to Dashboard Buttons */}
              <div className="flex gap-2 mt-3">
                {["watching", "will-watch", "watched"].map((status) => (
                  <button
                    key={status}
                    onClick={() => handleAddToDashboard(anime, status)}
                    className="bg-blue-500 text-white px-2 py-1 rounded text-xs hover:bg-blue-600"
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">
            No anime found
          </p>
        )}
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-6 gap-4">
        {pageInfo.currentPage > 1 && (
          <button
            className="px-4 py-2 bg-gray-200 rounded"
            onClick={() =>
              dispatch(
                fetchAnilistAnime({
                  page: pageInfo.currentPage - 1,
                  perPage: 20,
                  search,
                  genre,
                })
              )
            }
          >
            Previous
          </button>
        )}
        {pageInfo.hasNextPage && (
          <button
            className="px-4 py-2 bg-gray-200 rounded"
            onClick={() =>
              dispatch(
                fetchAnilistAnime({
                  page: pageInfo.currentPage + 1,
                  perPage: 20,
                  search,
                  genre,
                })
              )
            }
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
}




