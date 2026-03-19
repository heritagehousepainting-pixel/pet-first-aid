'use client';

import { useState, useEffect } from 'react';
import { getKitItems, updateKitItem, addCustomKitItem, deleteKitItem, type KitItem } from '@/lib/storage';

export default function Kit() {
  const [items, setItems] = useState<KitItem[]>([]);
  const [newItem, setNewItem] = useState('');
  const [showAdd, setShowAdd] = useState(false);

  useEffect(() => {
    setItems(getKitItems());
  }, []);

  const handleToggle = (item: KitItem) => {
    const updated = { ...item, checked: !item.checked };
    updateKitItem(updated);
    setItems(getKitItems());
  };

  const handleAddCustom = () => {
    if (!newItem.trim()) return;
    addCustomKitItem(newItem.trim());
    setItems(getKitItems());
    setNewItem('');
    setShowAdd(false);
  };

  const handleDelete = (id: string) => {
    deleteKitItem(id);
    setItems(getKitItems());
  };

  const checkedCount = items.filter(i => i.checked).length;
  const progress = items.length > 0 ? (checkedCount / items.length) * 100 : 0;

  return (
    <div className="p-4">
      <h1 className="font-heading text-2xl font-bold mb-4">Emergency Kit</h1>

      {/* Progress */}
      <div className="card mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="font-semibold">Preparedness</span>
          <span className="text-text-secondary">{checkedCount}/{items.length} items</span>
        </div>
        <div className="h-3 bg-surface rounded-full overflow-hidden">
          <div 
            className="h-full bg-safe transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        {progress === 100 && (
          <p className="text-safe text-sm mt-2">🎉 Your kit is complete!</p>
        )}
      </div>

      {/* Add Custom Item */}
      {showAdd ? (
        <div className="card mb-4">
          <input
            type="text"
            placeholder="Item name"
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            className="input-field w-full mb-3"
            autoFocus
          />
          <div className="flex gap-2">
            <button onClick={handleAddCustom} className="flex-1 btn-primary">
              Add
            </button>
            <button onClick={() => setShowAdd(false)} className="flex-1 btn-secondary">
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setShowAdd(true)}
          className="w-full card mb-4 text-center text-text-secondary hover:text-text-primary transition-colors"
        >
          + Add custom item
        </button>
      )}

      {/* Checklist */}
      <div className="space-y-2">
        {items.map((item) => (
          <div
            key={item.id}
            className={`card flex items-center gap-3 ${
              item.checked ? 'bg-safe/10 border border-safe/30' : ''
            }`}
          >
            <button
              onClick={() => handleToggle(item)}
              className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors ${
                item.checked 
                  ? 'bg-safe border-safe' 
                  : 'border-text-secondary/30 hover:border-safe'
              }`}
            >
              {item.checked && <span className="text-white text-sm">✓</span>}
            </button>
            <span className={`flex-1 ${item.checked ? 'line-through text-text-secondary' : ''}`}>
              {item.name}
            </span>
            {item.quantity > 1 && (
              <span className="text-text-secondary text-sm">×{item.quantity}</span>
            )}
            <button
              onClick={() => handleDelete(item.id)}
              className="text-text-secondary/50 hover:text-emergency text-sm"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {/* Tips */}
      <div className="mt-6 card bg-surface/50">
        <h3 className="font-semibold mb-2">📋 Tips</h3>
        <ul className="text-sm text-text-secondary space-y-2">
          <li>• Check your kit every 3-6 months</li>
          <li>• Replace expired medications</li>
          <li>• Include your pet&apos;s medical records</li>
          <li>• Keep a photo of your pet on your phone</li>
          <li>• Know your nearest 24/7 emergency vet</li>
        </ul>
      </div>
    </div>
  );
}
