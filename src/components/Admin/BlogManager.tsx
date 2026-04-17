/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Plus, Trash2, Edit2, X, Eye, EyeOff } from "lucide-react";
import { BlogPost } from "../../data/defaults";

interface BlogManagerProps {
  posts: BlogPost[];
  onUpdate: (posts: BlogPost[]) => void;
  onClose: () => void;
}

export default function BlogManager({ posts, onUpdate, onClose }: BlogManagerProps) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState<Partial<BlogPost>>({});

  const handleSave = () => {
    if (editingId === -1) {
      const newPost = {
        ...formData,
        id: Date.now(),
        slug: (formData.title || "new-post").toLowerCase().replace(/ /g, "-"),
        publishedAt: new Date().toISOString().split('T')[0],
        published: formData.published ?? true,
        coverImage: formData.coverImage || "https://picsum.photos/seed/post/1200/600",
        content: formData.content || "Start writing..."
      } as BlogPost;
      onUpdate([...posts, newPost]);
    } else {
      onUpdate(posts.map(p => p.id === editingId ? { ...p, ...formData } : p));
    }
    setEditingId(null);
  };

  const handleDelete = (id: number) => {
    onUpdate(posts.filter(p => p.id !== id));
  };

  const togglePublished = (id: number) => {
    onUpdate(posts.map(p => p.id === id ? { ...p, published: !p.published } : p));
  };

  return (
    <div className="fixed inset-0 z-[10005] flex items-center justify-center p-6 bg-brand-darkest/95 backdrop-blur-md">
      <div className="w-full max-w-4xl bg-brand-dark border border-brand-medium/30 rounded-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-brand-medium/20 flex justify-between items-center bg-brand-darkest">
          <h2 className="font-serif text-2xl text-brand-off-white">Manage Blog Posts</h2>
          <button onClick={onClose} className="text-brand-medium hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <button 
            onClick={() => { setEditingId(-1); setFormData({}); }}
            className="w-full py-4 border-2 border-dashed border-brand-medium/30 rounded-xl text-brand-medium hover:text-brand-light-green hover:border-brand-light-green/50 transition-all flex items-center justify-center gap-2 font-bold uppercase tracking-widest text-xs"
          >
            <Plus size={18} /> Create New Post
          </button>

          {posts.map(post => (
            <div key={post.id} className="bg-brand-darkest p-4 rounded-xl border border-brand-medium/20 flex gap-4 items-center">
              <img src={post.coverImage} className="w-20 h-20 object-cover rounded-lg" alt="" />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-brand-off-white font-medium">{post.title}</h3>
                  {!post.published && (
                    <span className="text-[9px] bg-red-900/50 text-red-200 px-2 py-0.5 rounded uppercase tracking-widest">Draft</span>
                  )}
                </div>
                <p className="text-brand-medium text-xs">{post.publishedAt}</p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => togglePublished(post.id)}
                  title={post.published ? "Unpublish" : "Publish"}
                  className={`p-2 transition-colors ${post.published ? 'text-brand-light-green' : 'text-brand-medium'}`}
                >
                  {post.published ? <Eye size={18} /> : <EyeOff size={18} />}
                </button>
                <button 
                  onClick={() => { setEditingId(post.id); setFormData(post); }}
                  className="p-2 text-brand-medium hover:text-brand-light-green transition-colors"
                >
                  <Edit2 size={18} />
                </button>
                <button 
                  onClick={() => handleDelete(post.id)}
                  className="p-2 text-brand-medium hover:text-red-500 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {editingId !== null && (
          <div className="absolute inset-0 bg-brand-darkest/90 p-10 z-10 flex flex-col justify-center items-center">
            <div className="w-full max-w-lg space-y-6">
              <h3 className="text-xl font-serif text-brand-off-white">{editingId === -1 ? "New" : "Edit"} Blog Post</h3>
              <div className="space-y-4">
                <input 
                  placeholder="Post Title"
                  value={formData.title || ""}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  className="w-full bg-brand-dark border border-brand-medium/30 rounded-lg p-3 text-white"
                />
                <textarea 
                  placeholder="Meta Description"
                  rows={2}
                  value={formData.metaDescription || ""}
                  onChange={e => setFormData({...formData, metaDescription: e.target.value})}
                  className="w-full bg-brand-dark border border-brand-medium/30 rounded-lg p-3 text-white"
                />
                <textarea 
                  placeholder="Post Content (Markdown supported)"
                  rows={6}
                  value={formData.content || ""}
                  onChange={e => setFormData({...formData, content: e.target.value})}
                  className="w-full bg-brand-dark border border-brand-medium/30 rounded-lg p-3 text-white font-mono text-sm"
                />
              </div>
              <div className="flex gap-4">
                <button onClick={handleSave} className="flex-1 bg-brand-light-green text-brand-darkest font-bold py-3 rounded-lg">Save</button>
                <button onClick={() => setEditingId(null)} className="flex-1 bg-brand-dark border border-brand-medium text-white py-3 rounded-lg">Cancel</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
