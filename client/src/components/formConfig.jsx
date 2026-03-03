// formConfig.js
export const blogFormConfig = {
    initialValues: {
        title: "",
        task: "",
        desc: "",
        hero: null,
    },
    validationSchema: (Yup) =>
        Yup.object({
            title: Yup.string().required("Title is required"),
            task: Yup.string().required("Task is required"),
            desc: Yup.string().required("Description is required"),
            hero: Yup.mixed(), // file input optional
        }),
    fields: [
        { name: "title", label: "Title", type: "text", size: "big" },
        { name: "task", label: "Task", type: "text", size: "normal" },
        { name: "desc", label: "Description", type: "textarea", size: "big" },
        { name: "hero", label: "Image", type: "file" },
    ],
};