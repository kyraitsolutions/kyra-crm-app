import { baseApi } from "./baseApi";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (body) => ({
        url: "/auth/login",
        method: "POST",
        body,
      }),
    }),

    googleLogin: builder.mutation({
      query: (body) => ({
        url: "/auth/google/mobile",
        method: "POST",
        body,
      }),
    }),

    getProfile: builder.query({
      query: () => "/auth/profile",
    }),
  }),
  overrideExisting: true, // ✅ ensures no override warnings
});

export const {
  useLoginMutation,
  useGoogleLoginMutation,
  useGetProfileQuery,
} = authApi;
