import PersonForm from "./PersonForm"
import PersonList from "./PersonList"
import { useForm } from "react-hook-form"
import { useState, useEffect } from "react"
import toast from 'react-hot-toast';
import axios from "axios";
import { Users, Plus } from 'lucide-react'


function Person() {
    const BASE_URL = import.meta.env.VITE_BASE_API_URL + '/people';
    const [people, setPeople] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        try {
            const LoadPeople = async () => {
                var peopleData = (await axios.get(BASE_URL)).data;
                setPeople(peopleData);
            }
            LoadPeople();
        } catch (error) {
            toast.error(`An error occurred while loading the people: ${error.message}`);
        }
        finally { setLoading(false); }
    },[])

    const DefaultFormValues = {
        id: 0,
        firstName: '',
        lastName: '',
    }

    const methods = useForm({
        defaultValues: DefaultFormValues
    })

    const [editData, setEditData] = useState(null);

    useEffect(() => {
        methods.reset(editData);
    }, [editData])

    const handleFormReset = () => {
        methods.reset(DefaultFormValues);
    }

    const handleFormSubmit = async (person) => {
        setLoading(true);
        try {
            if (person.id <= 0) {
                const createdPerson = (await axios.post(BASE_URL, person)).data;
                setPeople((perviousPerson) => [...perviousPerson, createdPerson]);
            }
            else {
                await axios.put(`${BASE_URL}/${person.id}`, person);
                setPeople((perviousPerson) => perviousPerson.map(p => p.id === person.id ? person : p));
            }
            methods.reset(DefaultFormValues);
            toast.success('Saved successfully!');
        } catch (error) {
            toast.error(`An error occurred while saving the person: ${error.message}`);
        } finally
        {
            setLoading(false);
        }
    }

    const handlePersonEdit = (person) => {
        setEditData(person);
    }
    
    const handlePersonDelete = async (person) => {
        setLoading(true);

        const confirmed = await new Promise((resolve) => {
            toast((t) => (
                <div className="flex flex-col gap-2">
                    <p className="font-medium">
                        Are you sure you want to delete <span className="text-red-500">{person.firstName} {person.lastName}</span>?
                    </p>
                    <div className="flex gap-2 justify-end">
                        <button onClick={() => { toast.dismiss(t.id); resolve(false); }}
                            className="px-3 py-1 text-sm bg-gray-200 rounded hover:bg-gray-300">
                            Cancel
                        </button>
                        <button onClick={() => { toast.dismiss(t.id); resolve(true); }}
                            className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600">
                            Delete
                        </button>
                    </div>
                </div>
            ), { duration: Infinity });
        });

        if (!confirmed) {
            setLoading(false);
            return;
        }

        try {
            await axios.delete(`${BASE_URL}/${person.id}`);
            setPeople((perviousPerson) => perviousPerson.filter(p => p.id !== person.id));
            toast.success('Deleted successfully!');
        } catch (error) {
            toast.error(`An error occurred while deleting the person: ${error.message}`);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-gray-50 py-10">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">

                {/* Header */}
                <div className="text-center space-y-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-blue-50 text-blue-600 px-3 py-1 rounded-full">
                        <Users size={12} /> Person Management
                    </span>
                    <h1 className="text-2xl font-medium text-gray-900 tracking-tight">
                        Manage your people
                    </h1>
                    <p className="text-sm text-gray-400">Add, edit, and remove people from your records</p>
                </div>

                {/* Loading bar */}
                {loading && (
                    <div className="w-full h-0.5 bg-blue-100 rounded overflow-hidden">
                        <div className="h-full w-1/3 bg-blue-500 rounded animate-[slide_1.2s_infinite]" />
                    </div>
                )}

                {/* 2 column layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

                    {/* Form Card — left, narrow */}
                    <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm lg:col-span-1">
                        <div className="flex items-center gap-2.5 mb-5 pb-4 border-b border-gray-100">
                            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                                <Plus size={16} className="text-blue-600" />
                            </div>
                            <span className="text-sm font-medium text-gray-800">Add new person</span>
                        </div>
                        <PersonForm methods={methods} onFormReset={handleFormReset} onFormSubmit={handleFormSubmit} />
                    </div>

                    {/* List Card — right, wide */}
                    <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm lg:col-span-2">
                        <div className="flex items-center gap-2.5 mb-5 pb-4 border-b border-gray-100">
                            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                                <Users size={16} className="text-blue-600" />
                            </div>
                            <span className="text-sm font-medium text-gray-800">All people</span>
                        </div>
                        <PersonList peopleList={people} onPersonEdit={handlePersonEdit} onPersonDelete={handlePersonDelete} />
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Person;