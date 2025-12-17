// 'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import Sidebar from '@/components/Sidebar';
import Topbar from '@/components/Topbar';
import ProtectedRoute from '@/components/ProtectedRoute';
import TextInput from '@/components/TextInput';
import TextArea from '@/components/TextArea';
import Modal from '@/components/Modal';
import { experienceAPI } from '@/lib/api';
import { toast } from 'react-toastify';
import { FiEdit, FiTrash2, FiPlus } from 'react-icons/fi';

export default function ExperiencePage() {
  const [experiences, setExperiences] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    fetchExperience();
  }, []);

  const fetchExperience = async () => {
    try {
      const response = await experienceAPI.getAll();
      setExperiences(response.data);
    } catch (error) {
      toast.error('Error fetching experience');
    }
  };

    const onSubmit = async (formData) => {
        try {
            const payload = {
                company: formData.company,
                position: formData.position,
                description: formData.description,
                start_date: formData.startDate || null,
                end_date: formData.currentlyWorking ? null : formData.endDate,
                currently_working: !!formData.currentlyWorking,
            };

            if (editingId) {
                await experienceAPI.update(editingId, payload);
                toast.success('Experience updated');
            } else {
                await experienceAPI.create(payload);
                toast.success('Experience created');
            }

            setModalOpen(false);
            reset();
            setEditingId(null);
            fetchExperience();
        } catch (error) {
            console.error(error);
            toast.error('Error saving experience');
        }
    };


  const handleEdit = (exp) => {
    reset(exp);
      setEditingId(exp.id);


    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await experienceAPI.delete(id);
        toast.success('Experience deleted');
        fetchExperience();
      } catch (error) {
        toast.error('Error deleting experience');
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
              <h1 className="text-3xl font-bold">Experience</h1>
              <button
                onClick={() => {
                  reset();
                  setEditingId(null);
                  setModalOpen(true);
                }}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center gap-2"
              >
                <FiPlus /> Add Experience
              </button>
            </div>

            <div className="bg-white rounded shadow overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left font-semibold">Company</th>
                    <th className="px-6 py-3 text-left font-semibold">Position</th>
                    <th className="px-6 py-3 text-left font-semibold">Start Date</th>
                    <th className="px-6 py-3 text-left font-semibold">End Date</th>
                    <th className="px-6 py-3 text-left font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {experiences.map((exp) => (
                    <tr key={exp.id} className="border-t hover:bg-gray-50">
                      <td className="px-6 py-4">{exp.company}</td>
                      <td className="px-6 py-4">{exp.position}</td>
                      <td className="px-6 py-4">{new Date(exp.start_date).toLocaleDateString()}</td>
                      <td className="px-6 py-4">
                          {exp.currently_working
                              ? 'Present'
                              : exp.end_date
                                  ? new Date(exp.end_date).toLocaleDateString()
                                  : '-'}
                      </td>
                      <td className="px-6 py-4 flex gap-2">
                        <button
                          onClick={() => handleEdit(exp)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <FiEdit />
                        </button>
                        <button
                          onClick={() => handleDelete(exp.id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <FiTrash2 />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={modalOpen}
        title={editingId ? 'Edit Experience' : 'Add Experience'}
        onClose={() => {
          setModalOpen(false);
          reset();
          setEditingId(null);
        }}
        onSubmit={handleSubmit(onSubmit)}
      >
        <TextInput label="Company" name="company" register={register} errors={errors} />
        <TextInput label="Position" name="position" register={register} errors={errors} />
        <TextArea label="Description" name="description" register={register} errors={errors} />
        <TextInput label="Start Date" name="startDate" type="date" register={register} errors={errors} />
        <TextInput label="End Date" name="endDate" type="date" register={register} errors={errors} />
        <div className="mb-4">
          <label className="flex items-center">
            <input type="checkbox" {...register('currentlyWorking')} className="mr-2" />
            <span className="text-sm font-semibold">Currently Working</span>
          </label>
        </div>
      </Modal>
    </ProtectedRoute>
  );
}
