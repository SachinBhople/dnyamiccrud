// import React, { useState } from "react";
// import {
//     useAddBlogMutation,
//     useDeleteBlogMutation,
//     useGetAllBlogsQuery,
//     useUpdateBlogMutation,
// } from "../redux/todoApi";

// const Todo = () => {
//     const { data, isLoading } = useGetAllBlogsQuery();
//     const [addblog] = useAddBlogMutation();
//     const [updateblog] = useUpdateBlogMutation();
//     const [deleteblog] = useDeleteBlogMutation();
//     console.log(data, "DDD");

//     const [showModal, setShowModal] = useState(false);
//     const [editId, setEditId] = useState(null);

//     const [formData, setFormData] = useState({
//         title: "",
//         task: "",
//         desc: "",
//         hero: null,
//     });

//     // Handle input
//     const handleChange = (e) => {
//         const { name, value, files } = e.target;

//         if (name === "hero") {
//             setFormData({ ...formData, hero: files[0] });
//         } else {
//             setFormData({ ...formData, [name]: value });
//         }
//     };

//     // Reset
//     const resetForm = () => {
//         setFormData({
//             title: "",
//             task: "",
//             desc: "",
//             hero: null,
//         });
//         setEditId(null);
//     };

//     // Submit (ADD / UPDATE)
//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         const fd = new FormData();
//         fd.append("title", formData.title);
//         fd.append("task", formData.task);
//         fd.append("desc", formData.desc);
//         if (formData.hero) {
//             fd.append("hero", formData.hero);
//         }

//         try {
//             if (editId) {
//                 await updateblog({ id: editId, data: fd });
//             } else {
//                 await addblog(fd);
//             }

//             resetForm();
//             setShowModal(false);
//         } catch (err) {
//             console.log(err);
//         }
//     };

//     // Delete
//     const handleDelete = async (id) => {
//         await deleteblog(id);
//     };

//     // Edit
//     const handleEdit = (blog) => {
//         setFormData({
//             title: blog.title,
//             task: blog.task,
//             desc: blog.desc,
//             hero: null,
//         });
//         setEditId(blog._id);
//         setShowModal(true);
//     };

//     const blogs = data?.result || data || [];

//     return (
//         <div className="min-h-screen bg-gray-100 p-4 md:p-10">

//             <div className="flex justify-between items-center mb-6">
//                 <h1 className="text-2xl md:text-3xl font-bold">Todo Dashboard</h1>
//                 <button
//                     onClick={() => setShowModal(true)}
//                     className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
//                 >
//                     + Add Todo
//                 </button>
//             </div>

//             <div className="overflow-x-auto bg-white rounded-xl shadow">
//                 <table className="min-w-full text-sm md:text-base">
//                     <thead className="bg-gray-200">
//                         <tr>
//                             <th className="p-3 text-left">Title</th>
//                             <th className="p-3 text-left">Task</th>
//                             <th className="p-3 text-left">Description</th>
//                             <th className="p-3 text-left">Image</th>
//                             <th className="p-3 text-left">Actions</th>
//                         </tr>
//                     </thead>

//                     <tbody>
//                         {isLoading ? (
//                             <tr>
//                                 <td colSpan="5" className="text-center p-4">
//                                     Loading...
//                                 </td>
//                             </tr>
//                         ) : blogs.length === 0 ? (
//                             <tr>
//                                 <td colSpan="5" className="text-center p-4">
//                                     No Todos Available
//                                 </td>
//                             </tr>
//                         ) : (
//                             blogs.map((blog) => (
//                                 <tr key={blog._id} className="border-t">
//                                     <td className="p-3">{blog.title}</td>
//                                     <td className="p-3">{blog.task}</td>
//                                     <td className="p-3">{blog.desc}</td>
//                                     <td className="p-3">
//                                         {blog.hero && (
//                                             <img
//                                                 src={`http://localhost:5000/${blog.hero}`}
//                                                 alt="preview"
//                                                 className="w-16 h-16 object-cover rounded"
//                                             />
//                                         )}
//                                     </td>
//                                     <td className="p-3 space-x-2">
//                                         <button
//                                             onClick={() => handleEdit(blog)}
//                                             className="bg-yellow-400 px-3 py-1 rounded"
//                                         >
//                                             Edit
//                                         </button>
//                                         <button
//                                             onClick={() => handleDelete(blog._id)}
//                                             className="bg-red-500 text-white px-3 py-1 rounded"
//                                         >
//                                             Delete
//                                         </button>
//                                     </td>
//                                 </tr>
//                             ))
//                         )}
//                     </tbody>
//                 </table>
//             </div>

//             {showModal && (
//                 <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center p-4">
//                     <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-6 relative">

//                         <h2 className="text-xl font-semibold mb-4">
//                             {editId ? "Edit Todo" : "Add Todo"}
//                         </h2>

//                         <form onSubmit={handleSubmit} className="space-y-4">

//                             <input
//                                 type="text"
//                                 name="title"
//                                 placeholder="Title"
//                                 value={formData.title}
//                                 onChange={handleChange}
//                                 className="w-full border p-2 rounded"
//                             />

//                             <input
//                                 type="text"
//                                 name="task"
//                                 placeholder="Task"
//                                 value={formData.task}
//                                 onChange={handleChange}
//                                 className="w-full border p-2 rounded"
//                             />

//                             <textarea
//                                 name="desc"
//                                 placeholder="Description"
//                                 value={formData.desc}
//                                 onChange={handleChange}
//                                 className="w-full border p-2 rounded"
//                             />

//                             <input
//                                 type="file"
//                                 name="hero"
//                                 onChange={handleChange}
//                                 className="w-full"
//                             />

//                             <div className="flex justify-end gap-3">
//                                 <button
//                                     type="button"
//                                     onClick={() => {
//                                         resetForm();
//                                         setShowModal(false);
//                                     }}
//                                     className="px-4 py-2 bg-gray-300 rounded"
//                                 >
//                                     Cancel
//                                 </button>

//                                 <button
//                                     type="submit"
//                                     className="px-4 py-2 bg-blue-600 text-white rounded"
//                                 >
//                                     {editId ? "Update" : "Save"}
//                                 </button>
//                             </div>

//                         </form>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default Todo;

import React, { useState } from "react";
import {
    useAddBlogMutation,
    useDeleteBlogMutation,
    useGetAllBlogsQuery,
    useUpdateBlogMutation,
} from "../redux/todoApi";
import { useFormik } from "formik";
import * as Yup from "yup";
import classNames from "classnames";
import FileInput from "../components/FileInput";
import FormInput from "../components/FormInput";

const Todo = () => {
    const { data, isLoading } = useGetAllBlogsQuery();
    const [addblog] = useAddBlogMutation();
    const [updateblog] = useUpdateBlogMutation();
    const [deleteblog] = useDeleteBlogMutation();

    const [showModal, setShowModal] = useState(false);
    const [editId, setEditId] = useState(null);

    const blogs = data?.result || data || [];

    // ✅ Validation Schema
    const validationSchema = Yup.object({
        title: Yup.string().required("Title is required"),
        task: Yup.string().required("Task is required"),
        desc: Yup.string().required("Description is required"),
    });

    const formik = useFormik({
        initialValues: {
            title: "",
            task: "",
            desc: "",
            hero: null,
        },
        validationSchema,
        onSubmit: async (values, { resetForm }) => {
            const fd = new FormData();

            fd.append("title", values.title);
            fd.append("task", values.task);
            fd.append("desc", values.desc);

            if (values.hero) {
                fd.append("hero", values.hero);
            }

            try {
                if (editId) {
                    await updateblog({ id: editId, data: fd }).unwrap();
                } else {
                    await addblog(fd).unwrap();
                }

                resetForm();
                setEditId(null);
                setShowModal(false);
            } catch (err) {
                console.log(err);
            }
        }
    });

    const handleDelete = async (id) => {
        await deleteblog(id);
    };

    const handleEdit = (blog) => {
        formik.setValues({
            title: blog.title,
            task: blog.task,
            desc: blog.desc,

        });
        setEditId(blog._id);
        setShowModal(true);
    };

    return (
        <div className="min-h-screen bg-gray-100 p-4 md:p-10">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl md:text-3xl font-bold">Todo Dashboard</h1>
                <button
                    onClick={() => setShowModal(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                >
                    + Add Todo
                </button>
            </div>

            <div className="bg-white rounded-xl shadow">

                {/* Desktop Table */}
                <div className="hidden md:block overflow-x-auto">
                    <table className="min-w-full text-sm md:text-base">
                        <thead className="bg-gray-200">
                            <tr>
                                <th className="p-3 text-left">Title</th>
                                <th className="p-3 text-left">Task</th>
                                <th className="p-3 text-left">Description</th>
                                <th className="p-3 text-left">Image</th>
                                <th className="p-3 text-left">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {isLoading ? (
                                <tr>
                                    <td colSpan="5" className="text-center p-4">
                                        Loading...
                                    </td>
                                </tr>
                            ) : blogs.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="text-center p-4">
                                        No Todos Available
                                    </td>
                                </tr>
                            ) : (
                                blogs.map((blog) => (
                                    <tr key={blog._id} className="border-t">
                                        <td className="p-3">{blog.title}</td>
                                        <td className="p-3">{blog.task}</td>
                                        <td className="p-3 max-w-xs truncate">
                                            {blog.desc}
                                        </td>
                                        <td className="p-3">
                                            {blog.hero && (
                                                <img
                                                    src={`http://localhost:5000/${blog.hero}`}
                                                    alt="preview"
                                                    className="w-14 h-14 object-cover rounded"
                                                />
                                            )}
                                        </td>
                                        <td className="p-3">
                                            <div className="flex gap-2 flex-wrap">
                                                <button
                                                    onClick={() => handleEdit(blog)}
                                                    className="bg-yellow-400 px-3 py-1 rounded text-sm"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(blog._id)}
                                                    className="bg-red-500 text-white px-3 py-1 rounded text-sm"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Mobile Card Layout */}
                <div className="md:hidden p-4 space-y-4">
                    {isLoading ? (
                        <p className="text-center">Loading...</p>
                    ) : blogs.length === 0 ? (
                        <p className="text-center">No Todos Available</p>
                    ) : (
                        blogs.map((blog) => (
                            <div
                                key={blog._id}
                                className="border rounded-lg p-4 shadow-sm"
                            >
                                <div className="flex justify-between items-start gap-3">
                                    <div>
                                        <h3 className="font-semibold text-lg">
                                            {blog.title}
                                        </h3>
                                        <p className="text-sm text-gray-600">
                                            {blog.task}
                                        </p>
                                    </div>

                                    {blog.hero && (
                                        <img
                                            src={`http://localhost:5000/${blog.hero}`}
                                            alt="preview"
                                            className="w-16 h-16 object-cover rounded"
                                        />
                                    )}
                                </div>

                                <p className="text-sm text-gray-700 mt-2">
                                    {blog.desc}
                                </p>

                                <div className="flex gap-3 mt-4">
                                    <button
                                        onClick={() => handleEdit(blog)}
                                        className="flex-1 bg-yellow-400 py-2 rounded text-sm"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(blog._id)}
                                        className="flex-1 bg-red-500 text-white py-2 rounded text-sm"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center p-4">
                    <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-6 relative">
                        <h2 className="text-xl font-semibold mb-4">
                            {editId ? "Edit Todo" : "Add Todo"}
                        </h2>

                        <form onSubmit={formik.handleSubmit} className="space-y-4">
                            {/* <input
                                type="text"
                                name="title"
                                placeholder="Title"
                                value={formik.values.title}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                className={classNames(
                                    "w-full border p-2 rounded",
                                    {
                                        "border-red-500":
                                            formik.touched.title && formik.errors.title,
                                    }
                                )}
                            />
                            {formik.touched.title && formik.errors.title && (
                                <p className="text-red-500 text-sm">
                                    {formik.errors.title}
                                </p>
                            )}

                            <input
                                type="text"
                                name="task"
                                placeholder="Task"
                                value={formik.values.task}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                className={classNames(
                                    "w-full border p-2 rounded",
                                    {
                                        "border-red-500":
                                            formik.touched.task && formik.errors.task,
                                    }
                                )}
                            />
                            {formik.touched.task && formik.errors.task && (
                                <p className="text-red-500 text-sm">
                                    {formik.errors.task}
                                </p>
                            )}

                            <textarea
                                name="desc"
                                placeholder="Description"
                                value={formik.values.desc}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                className={classNames(
                                    "w-full border p-2 rounded",
                                    {
                                        "border-red-500":
                                            formik.touched.desc && formik.errors.desc,
                                    }
                                )}
                            />
                            {formik.touched.desc && formik.errors.desc && (
                                <p className="text-red-500 text-sm">
                                    {formik.errors.desc}
                                </p>
                            )}

                            <input
                                type="file"
                                name="hero"
                                onChange={(e) =>
                                    formik.setFieldValue("hero", e.target.files[0])
                                }
                                className="w-full"
                            /> */}

                            <FormInput
                                label="Title"
                                name="title"
                                placeholder="Enter title"
                                formik={formik}
                                size="normal"
                                labelSize="small"
                                errorSize="big"
                            />

                            <FormInput
                                label="Task"
                                name="task"
                                placeholder="Enter task"
                                formik={formik}
                                size="normal"
                                labelSize="big"
                                errorSize="normal"
                            />

                            <FormInput
                                label="Description"
                                name="desc"
                                placeholder="Enter description"
                                as="textarea"
                                formik={formik}
                                errorSize="small"
                            />

                            <FileInput
                                label="Upload Image"
                                name="hero"
                                formik={formik}
                            />
                            <div className="flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => {
                                        formik.resetForm();
                                        setEditId(null);
                                        setShowModal(false);
                                    }}
                                    className="px-4 py-2 bg-gray-300 rounded"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-blue-600 text-white rounded"
                                >
                                    {editId ? "Update" : "Save"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Todo;