/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Plus, Trash2, Edit2, X, Image as ImageIcon } from "lucide-react";
import { Listing } from "../../data/defaults";

interface ListingManagerProps {
  listings: Listing[];
  onUpdate: (listings: Listing[]) => void;
  onClose: () => void;
}

export default function ListingManager({ listings, onUpdate, onClose }: ListingManagerProps) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState<Partial<Listing>>({});

  const handleSave = () => {
    if (editingId === -1) {
      const newListing = {
        ...formData,
        id: Date.now(),
        images: formData.images || ["https://picsum.photos/seed/new/800/600"]
      } as Listing;
      onUpdate([...listings, newListing]);
    } else {
      onUpdate(listings.map(l => l.id === editingId ? { ...l, ...formData } : l));
    }
    setEditingId(null);
  };

  const handleDelete = (id: number) => {
    onUpdate(listings.filter(l => l.id !== id));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setFormData(prev => ({
          ...prev,
          images: [...(prev.images || []), base64String]
        }));
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images?.filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="fixed inset-0 z-[10005] flex items-center justify-center p-6 bg-brand-darkest/95 backdrop-blur-md">
      <div className="w-full max-w-4xl bg-brand-dark border border-brand-medium/30 rounded-2xl overflow-hidden flex flex-col h-full max-h-[90vh]">
        <div className="p-6 border-b border-brand-medium/20 flex justify-between items-center bg-brand-darkest shrink-0">
          <h2 className="font-serif text-2xl text-brand-off-white">Manage Listings</h2>
          <button onClick={onClose} className="text-brand-medium hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <button 
            onClick={() => { setEditingId(-1); setFormData({ images: [] }); }}
            className="w-full py-4 border-2 border-dashed border-brand-medium/30 rounded-xl text-brand-medium hover:text-brand-light-green hover:border-brand-light-green/50 transition-all flex items-center justify-center gap-2 font-bold uppercase tracking-widest text-xs"
          >
            <Plus size={18} /> Add New Listing
          </button>

          {listings.map(listing => (
            <div key={listing.id} className="bg-brand-darkest p-4 rounded-xl border border-brand-medium/20 flex gap-4 items-center">
              <img src={listing.images[0]} className="w-20 h-20 object-cover rounded-lg" alt="" referrerPolicy="no-referrer" />
              <div className="flex-1">
                <h3 className="text-brand-off-white font-medium">{listing.title}</h3>
                <p className="text-brand-medium text-xs">{listing.location}</p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => { setEditingId(listing.id); setFormData(listing); }}
                  className="p-2 text-brand-medium hover:text-brand-light-green transition-colors"
                >
                  <Edit2 size={18} />
                </button>
                <button 
                  onClick={() => handleDelete(listing.id)}
                  className="p-2 text-brand-medium hover:text-red-500 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {editingId !== null && (
          <div className="absolute inset-0 bg-brand-darkest/95 p-6 md:p-12 z-20 flex flex-col animate-in fade-in zoom-in duration-300">
            <div className="w-full max-w-2xl mx-auto flex flex-col h-full bg-brand-dark border border-brand-medium/30 rounded-2xl shadow-2xl overflow-hidden">
              <div className="p-6 border-b border-brand-medium/20 flex justify-between items-center bg-brand-darkest">
                <h3 className="text-xl font-serif text-brand-off-white">{editingId === -1 ? "Add New" : "Edit"} Listing</h3>
                <button onClick={() => setEditingId(null)} className="text-brand-medium hover:text-white">
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-8">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-brand-light-green">Property Title</label>
                    <input 
                      placeholder="e.g., Luxury Villa in Whitefield"
                      value={formData.title || ""}
                      onChange={e => setFormData({...formData, title: e.target.value})}
                      className="w-full bg-brand-darkest border border-brand-medium/30 rounded-lg p-3.5 text-white focus:border-brand-light-green/50 outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-brand-light-green">Location</label>
                    <input 
                      placeholder="e.g., Electronic City, Bengaluru"
                      value={formData.location || ""}
                      onChange={e => setFormData({...formData, location: e.target.value})}
                      className="w-full bg-brand-darkest border border-brand-medium/30 rounded-lg p-3.5 text-white focus:border-brand-light-green/50 outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-brand-light-green">Project Description</label>
                    <textarea 
                      placeholder="Describe the property highlights..."
                      rows={4}
                      value={formData.description || ""}
                      onChange={e => setFormData({...formData, description: e.target.value})}
                      className="w-full bg-brand-darkest border border-brand-medium/30 rounded-lg p-3.5 text-white focus:border-brand-light-green/50 outline-none transition-colors resize-none"
                    />
                  </div>

                  {/* Image Manager Section */}
                  <div className="space-y-4">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-brand-light-green block">Project Photos</label>
                    
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                      {formData.images?.map((img, idx) => (
                        <div key={idx} className="relative aspect-square group rounded-lg overflow-hidden border border-brand-medium/20">
                          <img src={img} className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
                          <button 
                            onClick={() => removeImage(idx)}
                            className="absolute inset-0 bg-red-600/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}
                      
                      <label className="aspect-square border-2 border-dashed border-brand-medium/30 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-brand-light-green/50 hover:bg-brand-light-green/5 transition-all group">
                        <ImageIcon className="text-brand-medium group-hover:text-brand-light-green mb-1" size={20} />
                        <span className="text-[9px] uppercase font-bold text-brand-medium group-hover:text-brand-light-green">Upload</span>
                        <input 
                          type="file" 
                          multiple 
                          accept="image/*" 
                          onChange={handleImageUpload} 
                          className="hidden" 
                        />
                      </label>
                    </div>
                    <p className="text-[10px] text-brand-medium italic">Tip: Upload high-quality images of the property. Local storage limits apply.</p>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-brand-medium/20 bg-brand-darkest flex gap-4">
                <button 
                  onClick={handleSave} 
                  className="flex-1 bg-brand-light-green text-brand-darkest font-extrabold py-4 rounded-lg uppercase tracking-widest text-xs shadow-lg shadow-brand-light-green/10 active:scale-95 transition-all"
                >
                  Confirm & Save Listing
                </button>
                <button 
                  onClick={() => setEditingId(null)} 
                  className="flex-1 bg-transparent border border-brand-medium text-brand-off-white font-bold py-4 rounded-lg uppercase tracking-widest text-xs hover:bg-brand-medium/10 transition-colors"
                >
                  Discard Changes
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
