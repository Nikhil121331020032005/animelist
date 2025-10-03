// src/app/AnimeSlice/AnimeSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const ANILIST_GRAPHQL_URL = "https://graphql.anilist.co";

export const fetchAnilistAnime = createAsyncThunk(
  "anime/fetchAnilistAnime",
  async ({ page = 1, perPage = 20, search = "", genre = "" }, thunkAPI) => {
    try {
      // Build query conditionally
      let filters = "type: ANIME";
      if (search) filters += `, search: "${search}"`;
      if (genre) filters += `, genre: "${genre}"`;

      const query = `
        query ($page: Int, $perPage: Int) {
          Page(page: $page, perPage: $perPage) {
            pageInfo {
              total
              currentPage
              lastPage
              hasNextPage
            }
            media(${filters}) {
              id
              title {
                romaji
                english
              }
              coverImage {
                large
              }
              genres
              averageScore
              episodes
              status
            }
          }
        }
      `;

      const response = await fetch(ANILIST_GRAPHQL_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, variables: { page, perPage } }),
      });

      const json = await response.json();
      if (json.errors) throw new Error(json.errors[0].message);

      return json.data.Page;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const animeSlice = createSlice({
  name: "anime",
  initialState: {
    animeList: [],
    pageInfo: {},
    loading: false,
    error: null,
    search: "",
    genre: "",
  },
  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    setGenre: (state, action) => {
      state.genre = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnilistAnime.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAnilistAnime.fulfilled, (state, action) => {
        state.loading = false;
        state.animeList = action.payload.media;
        state.pageInfo = action.payload.pageInfo;
      })
      .addCase(fetchAnilistAnime.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setSearch, setGenre } = animeSlice.actions;
export default animeSlice.reducer;





