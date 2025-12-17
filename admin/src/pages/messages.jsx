// 'use client';

import { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import Topbar from '@/components/Topbar';
import ProtectedRoute from '@/components/ProtectedRoute';
import { contactAPI } from '@/lib/api';
import { toast } from 'react-toastify';
import { FiTrash2, FiReply } from 'react-icons/fi';
// Import Reply from lucide-react if you want to use it instead of FiReply
import { Reply } from 'lucide-react';

export default function MessagesPage() {
    const [messages, setMessages] = useState([]);
    const [selectedMessage, setSelectedMessage] = useState(null);
    const [replyText, setReplyText] = useState('');

    useEffect(() => {
        fetchMessages();
    }, []);

    const fetchMessages = async () => {
        try {
            // contactAPI.getAll should return an object containing { data: messagesArray }
            const response = await contactAPI.getAll();
            // Assuming response.data is the array of messages
            setMessages(response.data);
        } catch (error) {
            toast.error('Error fetching messages');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this message?')) {
            try {
                await contactAPI.delete(id);
                toast.success('Message deleted');
                setSelectedMessage(null); // Deselect the message after deletion
                fetchMessages();
            } catch (error) {
                toast.error('Error deleting message');
            }
        }
    };

    const handleReply = async (id) => {
        // ID is passed as selectedMessage.id from the button click
        if (!replyText.trim()) {
            toast.error('Reply cannot be empty');
            return;
        }
        try {
            // Send the reply using the correct ID and reply text
            await contactAPI.reply(id, replyText);

            toast.success('Reply sent');
            setReplyText('');
            setSelectedMessage(null); // Clear the message details view
            fetchMessages(); // Refresh the list to show the 'replied' status update
        } catch (error) {
            // This catches the 401/403/500 from the backend.
            console.error(error); // Log the full error to the browser console for debugging
            toast.error('Error sending reply');
        }
    };

    return (
        <ProtectedRoute>
            <div className="flex h-screen">
                <Sidebar />
                <div className="flex-1 flex flex-col">
                    <Topbar />
                    <div className="flex-1 p-8 bg-gray-50 overflow-auto">
                        <h1 className="text-3xl font-bold mb-8">Contact Messages</h1>

                        <div className="grid grid-cols-3 gap-4 h-full">
                            {/* Messages List */}
                            <div className="col-span-1 bg-white rounded shadow overflow-auto">
                                {messages.map((msg) => (
                                    <div
                                        // 🚨 FIX 1: Use msg.id instead of msg._id
                                        key={msg.id}
                                        onClick={() => setSelectedMessage(msg)}
                                        className={`p-4 border-b cursor-pointer hover:bg-gray-100 ${
                                            // 🚨 FIX 2: Use selectedMessage?.id instead of selectedMessage?._id
                                            selectedMessage?.id === msg.id ? 'bg-blue-50' : ''
                                        }`}
                                    >
                                        <p className="font-semibold">{msg.name}</p>
                                        <p className="text-sm text-gray-600">{msg.subject}</p>
                                        <p className="text-xs text-gray-400 mt-1">
                                            {/* Optional: Use 'created_at' if Supabase returns that format */}
                                            {new Date(msg.created_at || msg.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            {/* Message Details */}
                            <div className="col-span-2 bg-white rounded shadow p-6">
                                {selectedMessage ? (
                                    <>
                                        <div className="mb-6">
                                            <h2 className="text-2xl font-bold mb-2">{selectedMessage.subject}</h2>
                                            <p className="text-gray-600">
                                                From: <strong>{selectedMessage.name}</strong> ({selectedMessage.email})
                                            </p>
                                            <p className="text-sm text-gray-500 mt-1">
                                                {new Date(selectedMessage.created_at || selectedMessage.createdAt).toLocaleString()}
                                            </p>
                                        </div>
                                        <div className="bg-gray-50 p-4 rounded mb-6 max-h-48 overflow-auto">
                                            <p>{selectedMessage.message}</p>
                                        </div>

                                        {selectedMessage.replied && (
                                            <div className="bg-green-50 p-4 rounded mb-6">
                                                <p className="text-sm text-green-600 font-semibold mb-2">Reply Sent:</p>
                                                <p>{selectedMessage.reply_message || selectedMessage.replyMessage}</p>
                                            </div>
                                        )}

                                        {!selectedMessage.replied && (
                                            <div className="mb-6">
                                                <label className="block text-sm font-semibold mb-2">Send Reply</label>
                                                <textarea
                                                    value={replyText}
                                                    onChange={(e) => setReplyText(e.target.value)}
                                                    rows={4}
                                                    className="w-full px-3 py-2 border border-gray-300 rounded"
                                                    placeholder="Type your reply..."
                                                />
                                                <button
                                                    // 🚨 FIX 3: Use selectedMessage.id instead of selectedMessage._id
                                                    onClick={() => handleReply(selectedMessage.id)}
                                                    className="mt-2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 flex items-center gap-2"
                                                >
                                                    <Reply /> Send Reply
                                                </button>
                                            </div>
                                        )}

                                        <button
                                            // 🚨 FIX 4: Use selectedMessage.id instead of selectedMessage._id
                                            onClick={() => handleDelete(selectedMessage.id)}
                                            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 flex items-center gap-2"
                                        >
                                            <FiTrash2 /> Delete Message
                                        </button>
                                    </>
                                ) : (
                                    <p className="text-gray-500 text-center">Select a message to view details</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </ProtectedRoute>
    );
}