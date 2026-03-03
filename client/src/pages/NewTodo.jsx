// import React, { useState } from "react";
// import { useAddBlogMutation, useDeleteBlogMutation, useGetAllBlogsQuery, useUpdateBlogMutation } from "../redux/todoApi";
// import * as Yup from "yup";
// import FormInput from "../components/FormInput";
// import FileInput from "../components/FileInput";
// import { blogFormConfig } from "../components/formConfig";
// import { useDynamicForm } from "../components/useDynamicForm";

// const NewTodo = () => {
//     const [editId, setEditId] = useState(null);
//     const [showModal, setShowModal] = useState(false);
//     const { data, isLoading } = useGetAllBlogsQuery()
//     const [addblog] = useAddBlogMutation();
//     const [updateblog] = useUpdateBlogMutation();
//     const [deleteblog] = useDeleteBlogMutation()
//     const blogs = data?.result || data || [];
//     // ✅ Dynamic Formik onSubmit
//     const onSubmit = async (values, { resetForm }) => {
//         const fd = new FormData();
//         fd.append("title", values.title);
//         fd.append("task", values.task);
//         fd.append("desc", values.desc);

//         if (values.hero) {
//             fd.append("hero", values.hero);
//         }

//         try {
//             if (editId) {
//                 await updateblog({ id: editId, data: fd }).unwrap();
//             } else {
//                 await addblog(fd).unwrap();
//             }

//             resetForm();
//             setEditId(null);
//             setShowModal(false);
//         } catch (err) {
//             console.log(err);
//         }
//     };

//     // ✅ Dynamic Formik setup
//     const formik = useDynamicForm(blogFormConfig, onSubmit, Yup);

//     const handledeleteblog = (id) => {
//         deleteblog(id)
//     }
//     return (
//         <div>
//             <button
//                 onClick={() => setShowModal(true)}
//                 className="bg-blue-600 text-white px-4 py-2 rounded"
//             >
//                 {editId ? "Edit Todo" : "+ Add Todo"}
//             </button>

//             <div className="bg-white rounded-xl shadow">

//                 {/* Desktop Table */}
//                 <div className="hidden md:block overflow-x-auto">
//                     <table className="min-w-full text-sm md:text-base">
//                         <thead className="bg-gray-200">
//                             <tr>
//                                 <th className="p-3 text-left">Title</th>
//                                 <th className="p-3 text-left">Task</th>
//                                 <th className="p-3 text-left">Description</th>
//                                 <th className="p-3 text-left">Image</th>
//                                 <th className="p-3 text-left">Actions</th>
//                             </tr>
//                         </thead>

//                         <tbody>
//                             {isLoading ? (
//                                 <tr>
//                                     <td colSpan="5" className="text-center p-4">
//                                         Loading...
//                                     </td>
//                                 </tr>
//                             ) : blogs.length === 0 ? (
//                                 <tr>
//                                     <td colSpan="5" className="text-center p-4">
//                                         No Todos Available
//                                     </td>
//                                 </tr>
//                             ) : (
//                                 blogs.map((blog) => (
//                                     <tr key={blog._id} className="border-t">
//                                         <td className="p-3">{blog.title}</td>
//                                         <td className="p-3">{blog.task}</td>
//                                         <td className="p-3 max-w-xs truncate">
//                                             {blog.desc}
//                                         </td>
//                                         <td className="p-3">
//                                             {blog.hero && (
//                                                 <img
//                                                     src={`http://localhost:5000/${blog.hero}`}
//                                                     alt="preview"
//                                                     className="w-14 h-14 object-cover rounded"
//                                                 />
//                                             )}
//                                         </td>
//                                         <td className="p-3">
//                                             <div className="flex gap-2 flex-wrap">
//                                                 <button
//                                                     onClick={() => handleEdit(blog)}
//                                                     className="bg-yellow-400 px-3 py-1 rounded text-sm"
//                                                 >
//                                                     Edit
//                                                 </button>
//                                                 <button
//                                                     onClick={() => handledeleteblog(blog._id)}
//                                                     className="bg-red-500 text-white px-3 py-1 rounded text-sm"
//                                                 >
//                                                     Delete
//                                                 </button>
//                                             </div>
//                                         </td>
//                                     </tr>
//                                 ))
//                             )}
//                         </tbody>
//                     </table>
//                 </div>

//                 {/* Mobile Card Layout */}
//                 <div className="md:hidden p-4 space-y-4">
//                     {isLoading ? (
//                         <p className="text-center">Loading...</p>
//                     ) : blogs.length === 0 ? (
//                         <p className="text-center">No Todos Available</p>
//                     ) : (
//                         blogs.map((blog) => (
//                             <div
//                                 key={blog._id}
//                                 className="border rounded-lg p-4 shadow-sm"
//                             >
//                                 <div className="flex justify-between items-start gap-3">
//                                     <div>
//                                         <h3 className="font-semibold text-lg">
//                                             {blog.title}
//                                         </h3>
//                                         <p className="text-sm text-gray-600">
//                                             {blog.task}
//                                         </p>
//                                     </div>

//                                     {blog.hero && (
//                                         <img
//                                             src={`http://localhost:5000/${blog.hero}`}
//                                             alt="preview"
//                                             className="w-16 h-16 object-cover rounded"
//                                         />
//                                     )}
//                                 </div>

//                                 <p className="text-sm text-gray-700 mt-2">
//                                     {blog.desc}
//                                 </p>

//                                 <div className="flex gap-3 mt-4">
//                                     <button
//                                         onClick={() => handleEdit(blog)}
//                                         className="flex-1 bg-yellow-400 py-2 rounded text-sm"
//                                     >
//                                         Edit
//                                     </button>
//                                     <button
//                                         onClick={() => handledeleteblog(blog._id)}
//                                         className="flex-1 bg-red-500 text-white py-2 rounded text-sm"
//                                     >
//                                         Delete
//                                     </button>
//                                 </div>
//                             </div>
//                         ))
//                     )}
//                 </div>
//             </div>

//             {showModal && (
//                 <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center p-4">
//                     <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-6 relative">
//                         <h2 className="text-xl font-semibold mb-4">
//                             {editId ? "Edit Todo" : "Add Todo"}
//                         </h2>

//                         <form onSubmit={formik.handleSubmit} className="space-y-4">
//                             <FormInput
//                                 label="Title"
//                                 name="title"
//                                 placeholder="Enter title"
//                                 formik={formik}
//                                 size="normal"
//                                 labelSize="normal"
//                                 errorSize="small"
//                             />

//                             <FormInput
//                                 label="Task"
//                                 name="task"
//                                 placeholder="Enter task"
//                                 formik={formik}
//                                 size="normal"
//                                 labelSize="normal"
//                                 errorSize="small"
//                             />

//                             <FormInput
//                                 label="Description"
//                                 name="desc"
//                                 placeholder="Enter description"
//                                 as="textarea"
//                                 formik={formik}
//                                 size="normal"
//                                 labelSize="normal"
//                                 errorSize="small"
//                             />

//                             <FileInput
//                                 label="Upload Image"
//                                 name="hero"
//                                 formik={formik}
//                             />

//                             <div className="flex justify-end gap-3">
//                                 <button
//                                     type="button"
//                                     onClick={() => {
//                                         formik.resetForm();
//                                         setEditId(null);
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

// export default NewTodo;


import React, { useState } from "react";
import { useAddBlogMutation, useDeleteBlogMutation, useGetAllBlogsQuery, useUpdateBlogMutation } from "../redux/todoApi";
import * as Yup from "yup";
import FormInput from "../components/FormInput";
import FileInput from "../components/FileInput";
import { blogFormConfig } from "../components/formConfig";
import { useDynamicForm } from "../components/useDynamicForm";

const NewTodo = () => {
    const [editId, setEditId] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const { data, isLoading } = useGetAllBlogsQuery();
    const [addblog] = useAddBlogMutation();
    const [updateblog] = useUpdateBlogMutation();
    const [deleteblog] = useDeleteBlogMutation();
    const blogs = data?.result || data || [];

    // ✅ Dynamic Formik onSubmit
    const onSubmit = async (values, { resetForm }) => {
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
    };

    // ✅ Dynamic Formik setup
    const formik = useDynamicForm(blogFormConfig, onSubmit, Yup);

    // ✅ Edit blog: prefill form and open modal
    const handleEdit = (blog) => {
        formik.setValues({
            title: blog.title,
            task: blog.task,
            desc: blog.desc,
            hero: null, // Reset file input; user can upload new
        });
        setEditId(blog._id);
        setShowModal(true);
    };

    // Delete blog
    const handleDelete = (id) => {
        deleteblog(id);
    };

    return (
        <div>
            <button
                onClick={() => setShowModal(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded"
            >
                {editId ? "Edit Todo" : "+ Add Todo"}
            </button>

            <div className="bg-white rounded-xl shadow mt-4">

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
                                        <td className="p-3 max-w-xs truncate">{blog.desc}</td>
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
                            <div key={blog._id} className="border rounded-lg p-4 shadow-sm">
                                <div className="flex justify-between items-start gap-3">
                                    <div>
                                        <h3 className="font-semibold text-lg">{blog.title}</h3>
                                        <p className="text-sm text-gray-600">{blog.task}</p>
                                    </div>
                                    {blog.hero && (
                                        <img
                                            src={`http://localhost:5000/${blog.hero}`}
                                            alt="preview"
                                            className="w-16 h-16 object-cover rounded"
                                        />
                                    )}
                                </div>
                                <p className="text-sm text-gray-700 mt-2">{blog.desc}</p>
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

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center p-4">
                    <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-6 relative">
                        <h2 className="text-xl font-semibold mb-4">
                            {editId ? "Edit Todo" : "Add Todo"}
                        </h2>

                        <form onSubmit={formik.handleSubmit} className="space-y-4">
                            <FormInput
                                label="Title"
                                name="title"
                                placeholder="Enter title"
                                formik={formik}
                                size="big"
                                labelSize="normal"
                                errorSize="small"
                            />
                            <FormInput
                                label="Task"
                                name="task"
                                placeholder="Enter task"
                                formik={formik}
                                size="big"
                                labelSize="normal"
                                errorSize="small"
                            />
                            <FormInput
                                label="Description"
                                name="desc"
                                placeholder="Enter description"
                                as="textarea"
                                formik={formik}
                                size="big"
                                labelSize="normal"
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

export default NewTodo;