'use client';

import { useState, useEffect } from 'react';
import { getVetContacts, saveVetContact, deleteVetContact, type VetContact } from '@/lib/storage';

export default function Contacts() {
  const [contacts, setContacts] = useState<VetContact[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', address: '', isEmergency: false });

  useEffect(() => {
    setContacts(getVetContacts());
  }, []);

  const handleSave = () => {
    if (!form.name || !form.phone) return;
    
    const contact: VetContact = {
      id: form.isEmergency ? 'emergency' : Date.now().toString(),
      name: form.name,
      phone: form.phone,
      address: form.address,
      isEmergency: form.isEmergency,
    };
    
    saveVetContact(contact);
    setContacts(getVetContacts());
    setShowForm(false);
    setForm({ name: '', phone: '', address: '', isEmergency: false });
  };

  const handleDelete = (id: string) => {
    deleteVetContact(id);
    setContacts(getVetContacts());
  };

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-heading text-2xl font-bold">Vet Contacts</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn-primary text-sm py-2 px-4"
        >
          {showForm ? 'Cancel' : '+ Add'}
        </button>
      </div>

      {/* Add Form */}
      {showForm && (
        <div className="card mb-6 space-y-4">
          <h2 className="font-semibold">Add New Contact</h2>
          <input
            type="text"
            placeholder="Vet Name / Clinic"
            value={form.name}
            onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))}
            className="input-field w-full"
          />
          <input
            type="tel"
            placeholder="Phone Number"
            value={form.phone}
            onChange={(e) => setForm(f => ({ ...f, phone: e.target.value }))}
            className="input-field w-full"
          />
          <input
            type="text"
            placeholder="Address (optional)"
            value={form.address}
            onChange={(e) => setForm(f => ({ ...f, address: e.target.value }))}
            className="input-field w-full"
          />
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={form.isEmergency}
              onChange={(e) => setForm(f => ({ ...f, isEmergency: e.target.checked }))}
              className="w-5 h-5 accent-emergency"
            />
            <span className="text-text-secondary">Set as primary emergency vet</span>
          </label>
          <button
            onClick={handleSave}
            className="w-full btn-primary"
            disabled={!form.name || !form.phone}
          >
            Save Contact
          </button>
        </div>
      )}

      {/* Emergency Vet Finder */}
      <a
        href="https://www.google.com/maps/search/emergency+vet+near+me"
        target="_blank"
        rel="noopener noreferrer"
        className="card flex items-center gap-4 mb-6 bg-emergency/20 border border-emergency/50"
      >
        <span className="text-3xl">🚨</span>
        <div className="flex-1">
          <p className="font-semibold text-emergency">Find Emergency Vets</p>
          <p className="text-sm text-text-secondary">Search nearby 24/7 animal hospitals</p>
        </div>
        <span className="text-text-secondary">→</span>
      </a>

      {/* Contacts List */}
      {contacts.length === 0 ? (
        <div className="card text-center py-8">
          <span className="text-4xl mb-3 block">📱</span>
          <p className="text-text-secondary">No vet contacts saved yet.</p>
          <p className="text-sm text-text-secondary/70 mt-1">Add your regular vet for quick access.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {contacts.map((contact) => (
            <div 
              key={contact.id} 
              className={`card ${contact.isEmergency ? 'border-2 border-emergency' : ''}`}
            >
              <div className="flex items-start gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-lg">{contact.name}</p>
                    {contact.isEmergency && (
                      <span className="bg-emergency text-white text-xs px-2 py-0.5 rounded-full">
                        Primary
                      </span>
                    )}
                  </div>
                  <p className="text-emergency font-medium mt-1">{contact.phone}</p>
                  {contact.address && (
                    <p className="text-sm text-text-secondary mt-1">{contact.address}</p>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => handleCall(contact.phone)}
                    className="btn-primary text-sm py-2 px-4"
                  >
                    📞 Call
                  </button>
                  <button
                    onClick={() => handleDelete(contact.id)}
                    className="text-xs text-text-secondary hover:text-emergency"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pet Poison Helpline */}
      <div className="mt-6">
        <h2 className="font-semibold text-lg mb-3">Hotlines</h2>
        <div className="space-y-3">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold">ASPCA Poison Control</p>
                <p className="text-emergency font-medium">888-426-4435</p>
              </div>
              <button
                onClick={() => handleCall('888-426-4435')}
                className="btn-primary text-sm py-2 px-4"
              >
                📞 Call
              </button>
            </div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold">Pet Poison Helpline</p>
                <p className="text-emergency font-medium">855-764-7661</p>
              </div>
              <button
                onClick={() => handleCall('855-764-7661')}
                className="btn-primary text-sm py-2 px-4"
              >
                📞 Call
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
