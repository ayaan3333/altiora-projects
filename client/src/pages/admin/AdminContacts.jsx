import React, { useState, useEffect } from 'react';
import { contactService } from '../../api';
import Loader from '../../components/ui/Loader';
import { Mail, Phone, Clock } from 'lucide-react';

const AdminContacts = () => {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchContacts = async () => {
            try {
                const { data } = await contactService.getAll();
                setContacts(data);
            } catch (err) {
                console.error("Failed to load contacts", err);
            } finally {
                setLoading(false);
            }
        };
        fetchContacts();
    }, []);

    if (loading) return <div className="py-20"><Loader /></div>;

    return (
        <div className="container-custom py-8">
            <h1 className="text-2xl font-bold text-altiora-dark mb-1">Inquiries & Leads</h1>
            <p className="text-gray-500 mb-8 pb-4 border-b">Overview of messages received via the Contact form.</p>

            <div className="grid gap-6">
                {contacts.length === 0 ? (
                    <div className="bg-white p-8 rounded border text-center text-gray-500">
                        No inquiries received yet.
                    </div>
                ) : (
                    contacts.map(contact => (
                        <div key={contact.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-lg font-bold text-altiora-dark">{contact.subject || 'No Subject Provided'}</h3>
                                    <p className="text-sm font-medium text-gray-600">From: {contact.name}</p>
                                </div>
                                <span className="flex items-center text-xs text-gray-400 font-medium">
                                    <Clock className="w-3 h-3 mr-1" />
                                    {new Date(contact.createdAt).toLocaleString()}
                                </span>
                            </div>
                            
                            <p className="text-gray-700 bg-gray-50 p-4 rounded-lg mb-4 text-sm leading-relaxed whitespace-pre-wrap">
                                {contact.message}
                            </p>

                            <div className="flex flex-wrap gap-4 text-sm text-altiora-cobalt border-t pt-4">
                                <a href={`mailto:${contact.email}`} className="flex items-center hover:underline bg-blue-50 px-3 py-1.5 rounded-md">
                                    <Mail className="w-4 h-4 mr-2" /> {contact.email}
                                </a>
                                {contact.phone && (
                                    <a href={`tel:${contact.phone}`} className="flex items-center hover:underline bg-blue-50 px-3 py-1.5 rounded-md">
                                        <Phone className="w-4 h-4 mr-2" /> {contact.phone}
                                    </a>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default AdminContacts;
