import { createApi } from "@reduxjs/toolkit/query/react";

import { axiosBaseQuery } from "@/services/api/axios-base-query";

export const api = createApi({
  reducerPath: "api",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["Auth", "Practice", "Favorites", "Profile", "Dashboard"],
  endpoints: () => ({}),
});

