import { Edit, Trash2 } from 'lucide-react';

const PersonList = ({ peopleList, onPersonEdit, onPersonDelete }) => {

    if (!peopleList || peopleList.length === 0) {
        return (
            <div className="text-center py-10 text-gray-400">
                <p className="text-sm font-medium">No people found</p>
                <p className="text-xs mt-1">Add some people using the form above.</p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full">
                <thead>
                    <tr className="border-b border-gray-100">
                        <th className="pb-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wide">
                            First name
                        </th>
                        <th className="pb-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wide">
                            Last name
                        </th>
                        <th className="pb-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wide">
                            Actions
                        </th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                    {peopleList.map(person => (
                        <tr key={person.id} className="group hover:bg-gray-50 transition-colors rounded-lg">
                            <td className="py-3 text-sm text-gray-900">
                                {person.firstName}
                            </td>
                            <td className="py-3 text-sm text-gray-900">
                                {person.lastName}
                            </td>
                            <td className="py-3">
                                <div className="flex items-center justify-end gap-1.5">
                                    <button
                                        onClick={() => onPersonEdit(person)}
                                        className="inline-flex items-center gap-1.5 h-8 px-3 text-xs font-medium text-gray-500 border border-gray-200 rounded-lg hover:bg-gray-100 hover:text-gray-900 transition-colors"
                                        title="Edit person"
                                    >
                                        <Edit size={12} />
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => onPersonDelete(person)}
                                        className="inline-flex items-center gap-1.5 h-8 px-3 text-xs font-medium text-red-500 border border-red-100 rounded-lg hover:bg-red-50 hover:text-red-700 transition-colors"
                                        title="Delete person"
                                    >
                                        <Trash2 size={12} />
                                        Delete
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default PersonList;