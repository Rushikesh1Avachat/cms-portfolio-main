// 'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import Sidebar from '@/components/Sidebar';
import Topbar from '@/components/Topbar';
import ProtectedRoute from '@/components/ProtectedRoute';
import TextInput from '@/components/TextInput';
import TextArea from '@/components/TextArea';
import Modal from '@/components/Modal';
import { projectsAPI } from '@/lib/api';
import { toast } from 'react-toastify';
import { FiEdit, FiTrash2, FiPlus } from 'react-icons/fi';

export default function ProjectsPage() {
    const [projects, setProjects] = useState([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const { register, handleSubmit, reset, formState: { errors } } = useForm();

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const response = await projectsAPI.getAll();
            setProjects(response.data);
        } catch (error) {
            toast.error('Error fetching projects');
        }
    };

    // const onSubmit = async (data) => {
    //     try {
    //         if (editingId) {
    //             await projectsAPI.update(editingId, data);
    //             toast.success('Project updated');
    //         } else {
    //             await projectsAPI.create(data);
    //             toast.success('Project created');
    //         }
    //         setModalOpen(false);
    //         reset();
    //         setEditingId(null);
    //         fetchProjects();
    //     } catch (error) {
    //         toast.error('Error saving project');
    //     }
    // };
    const onSubmit = async (data) => {
        try {
            const payload = {
                title: data.title,
                description: data.description,
                image: data.image || null,
                category: data.category || null,
                live_url: data.live_url || null,
                github_url: data.github_url || null,

                // ✅ REQUIRED BY SUPABASE
                technologies: [],      // FIX
                featured: false,       // SAFE DEFAULT
                order: 0               // SAFE DEFAULT
            };

            if (editingId) {
                await projectsAPI.update(editingId, payload);
                toast.success('Project updated');
            } else {
                await projectsAPI.create(payload);
                toast.success('Project created');
            }

            setModalOpen(false);
            reset();
            setEditingId(null);
            fetchProjects();
        } catch (error) {
            console.error(error);
            toast.error('Error saving project');
        }
    };


    const handleEdit = (project) => {
        reset({
            title: project.title,
            description: project.description,
            image: project.image,
            category: project.category,
            live_url: project.live_url,
            github_url: project.github_url,
        });

        setEditingId(project.id)
        setModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) {
            try {
                await projectsAPI.delete(id);
                toast.success('Project deleted');
                fetchProjects();
            } catch (error) {
                toast.error('Error deleting project');
            }
        }
    };

    return (
        <ProtectedRoute>
            <div className="flex h-screen">
                <Sidebar />
                <div className="flex-1 flex flex-col">
                    <Topbar />
                    <div className="flex-1 p-8 bg-gray-50 overflow-auto">
                        <div className="flex justify-between items-center mb-8">
                            <h1 className="text-3xl font-bold">Projects</h1>
                            <button
                                onClick={() => {
                                    reset();
                                    setEditingId(null);
                                    setModalOpen(true);
                                }}
                                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center gap-2"
                            >
                                <FiPlus /> Add Project
                            </button>
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                            {projects.map((project) => (
                                <div key={project.id}
                                     className="bg-white rounded shadow p-4">
                                    {project.image && (
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-48 object-cover rounded mb-4"
                                        />
                                    )}
                                    <h3 className="font-semibold text-lg mb-2">{project.title}</h3>
                                    <p className="text-gray-600 text-sm mb-4">{project.description}</p>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => handleEdit(project)}
                                            className="flex-1 text-blue-600 hover:text-blue-800 flex items-center justify-center gap-2"
                                        >
                                            <FiEdit /> Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(project.id)
                                            }
                                            className="flex-1 text-red-600 hover:text-red-800 flex items-center justify-center gap-2"
                                        >
                                            <FiTrash2 /> Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <Modal
                isOpen={modalOpen}
                title={editingId ? 'Edit Project' : 'Add Project'}
                onClose={() => {
                    setModalOpen(false);
                    reset();
                    setEditingId(null);
                }}
                onSubmit={handleSubmit(onSubmit)}
            >
                <TextInput label="Title" name="title" register={register} errors={errors} />
                <TextArea label="Description" name="description" register={register} errors={errors} />
                <TextInput label="Image URL" name="image" register={register} errors={errors} />
                <TextInput label="Category" name="category" register={register} errors={errors} />
                <TextInput
                    label="Live URL"
                    name="live_url"
                    register={register}
                    errors={errors}
                />

                <TextInput
                    label="GitHub URL"
                    name="github_url"
                    register={register}
                    errors={errors}
                />

            </Modal>
        </ProtectedRoute>
    );
}