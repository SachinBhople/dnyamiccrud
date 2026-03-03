import React from "react";

const FileInput = ({ label, name, formik }) => {
    return (
        <div className="flex flex-col gap-1">
            {label && (
                <label className="text-sm font-medium text-gray-700">
                    {label}
                </label>
            )}

            <input
                type="file"
                name={name}
                onChange={(e) =>
                    formik.setFieldValue(name, e.target.files[0])
                }
                className="w-full text-sm"
            />
        </div>
    );
};

export default FileInput;