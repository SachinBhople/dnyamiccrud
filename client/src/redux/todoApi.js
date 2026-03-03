import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const todoApi = createApi({
    reducerPath: "todoApi",

    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:5000/api",
    }),

    tagTypes: ["Blog"],

    endpoints: (builder) => ({

        // 🔹 GET ALL BLOGS
        getAllBlogs: builder.query({
            query: () => ({
                url: "/",
                method: "GET",
            }),
            providesTags: ["Blog"],
        }),

        // 🔹 ADD BLOG
        addBlog: builder.mutation({
            query: (blogData) => ({
                url: "/add-blog",
                method: "POST",
                body: blogData,
            }),
            invalidatesTags: ["Blog"],
        }),

        // 🔹 UPDATE BLOG
        updateBlog: builder.mutation({
            query: ({ id, data }) => ({
                url: `/update-blog/${id}`,
                method: "PUT",
                body: data,
            }),
            invalidatesTags: ["Blog"],
        }),

        // 🔹 DELETE BLOG
        deleteBlog: builder.mutation({
            query: (id) => ({
                url: `/delete-blog/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Blog"],
        }),

    }),
});

export const {
    useGetAllBlogsQuery,
    useAddBlogMutation,
    useUpdateBlogMutation,
    useDeleteBlogMutation,
} = todoApi;