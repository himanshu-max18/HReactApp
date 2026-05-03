import { Save, RotateCcw } from 'lucide-react';

const PersonForm = ({ methods, onFormReset, onFormSubmit }) => {

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = methods;

    return (
        <form className="space-y-4" onSubmit={handleSubmit(onFormSubmit)}>
            <input type="hidden" {...register("id")} />

            <div className="flex flex-col sm:flex-row gap-4">
                {/* First Name */}
                <div className="flex-1 space-y-1.5">
                    <label className="block text-xs font-medium text-gray-500">
                        First name*
                    </label>
                    <input
                        type="text"
                        {...register("firstName", { required: true, maxLength: 30 })}
                        placeholder="e.g. Rahul"
                        className="w-full h-9 px-3 text-sm rounded-lg border border-gray-200 bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all"
                    />
                    {errors.firstName?.type === "required" && (
                        <p className="text-xs text-red-500">First name is required</p>
                    )}
                    {errors.firstName?.type === "maxLength" && (
                        <p className="text-xs text-red-500">Max 30 characters allowed</p>
                    )}
                </div>

                {/* Last Name */}
                <div className="flex-1 space-y-1.5">
                    <label className="block text-xs font-medium text-gray-500">
                        Last name*
                    </label>
                    <input
                        type="text"
                        {...register("lastName", { required: true, maxLength: 30 })}
                        placeholder="e.g. Sharma"
                        className="w-full h-9 px-3 text-sm rounded-lg border border-gray-200 bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all"
                    />
                    {errors.lastName?.type === "required" && (
                        <p className="text-xs text-red-500">Last name is required</p>
                    )}
                    {errors.lastName?.type === "maxLength" && (
                        <p className="text-xs text-red-500">Max 30 characters allowed</p>
                    )}
                </div>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-2 pt-1">
                <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 h-9 px-4 text-sm font-medium bg-gray-900 text-white rounded-lg hover:bg-gray-700 transition-colors"
                >
                    <Save size={14} />
                    Save
                </button>
                <button
                    type="button"
                    onClick={onFormReset}
                    className="inline-flex items-center gap-1.5 h-9 px-4 text-sm font-medium text-gray-500 border border-gray-200 rounded-lg hover:bg-gray-50 hover:text-gray-900 transition-colors"
                >
                    <RotateCcw size={14} />
                    Reset
                </button>
            </div>
        </form>
    );
};

export default PersonForm;