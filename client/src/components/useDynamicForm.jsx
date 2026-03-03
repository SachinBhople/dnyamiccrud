// useDynamicForm.js
import { useFormik } from "formik";

export const useDynamicForm = (config, onSubmit, Yup) => {
    const formik = useFormik({
        initialValues: config.initialValues,
        validationSchema: config.validationSchema(Yup),
        onSubmit,
    });

    return formik;
};