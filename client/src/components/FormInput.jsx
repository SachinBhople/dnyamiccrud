// import React from "react";
// import classNames from "classnames";

// const FormInput = ({
//     label,
//     name,
//     type = "text",
//     formik,
//     placeholder,
//     as = "input", // input | textarea
// }) => {
//     const Component = as;

//     return (
//         <div className="flex flex-col gap-1">
//             {label && (
//                 <label className="text-sm font-medium text-gray-700">
//                     {label}
//                 </label>
//             )}

//             <Component
//                 type={type}
//                 name={name}
//                 placeholder={placeholder}
//                 value={formik.values[name]}
//                 onChange={formik.handleChange}
//                 onBlur={formik.handleBlur}
//                 className={classNames(
//                     "w-full border px-3 py-2 rounded-lg outline-none transition",
//                     "focus:ring-2 focus:ring-blue-500",
//                     {
//                         "border-red-500 focus:ring-red-400":
//                             formik.touched[name] && formik.errors[name],
//                         "border-gray-300":
//                             !(formik.touched[name] && formik.errors[name]),
//                     }
//                 )}
//             />

//             {formik.touched[name] && formik.errors[name] && (
//                 <p className="text-red-500 text-sm">
//                     {formik.errors[name]}
//                 </p>
//             )}
//         </div>
//     );
// };

// export default FormInput;


import React from "react";
import classNames from "classnames";

const FormInput = ({
    label,
    name,
    type = "text",
    formik,
    placeholder,
    as = "input", // input | textarea
    size = "normal", // normal | big | small
    labelSize = "normal",
    className, // additional custom classes
    errorSize = "normal"
}) => {
    const Component = as;

    // Define padding and font size based on size prop
    const sizeClasses = {
        small: "px-2 py-1 text-sm",
        normal: "px-3 py-2 text-base",
        big: "px-4 py-3 text-lg",
    };
    const labelSizeClasses = {
        small: "text-xs",
        normal: "text-sm",
        big: "text-lg",
    };


    const errorSizeClasses = {
        small: "text-xs",
        normal: "text-sm",
        big: "text-lg",
    };

    return (
        <div className={classNames("flex flex-col gap-1", className)}>
            {label && (
                <label
                    className={classNames(
                        "font-medium text-gray-700",
                        labelSizeClasses[labelSize]
                    )}
                >
                    {label}
                </label>
            )}

            <Component
                type={type}
                name={name}
                placeholder={placeholder}
                value={formik.values[name]}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={classNames(
                    "w-full border rounded-lg outline-none transition focus:ring-2 focus:ring-blue-500",
                    sizeClasses[size], // dynamic padding & font
                    {
                        "border-red-500 focus:ring-red-400":
                            formik.touched[name] && formik.errors[name],
                        "border-gray-300":
                            !(formik.touched[name] && formik.errors[name]),
                    }
                )}
            />

            {formik.touched[name] && formik.errors[name] && (
                <p
                    className={classNames(
                        "text-red-500",
                        errorSizeClasses[errorSize]
                    )}
                >
                    {formik.errors[name]}
                </p>
            )}
        </div>
    );
};

export default FormInput;