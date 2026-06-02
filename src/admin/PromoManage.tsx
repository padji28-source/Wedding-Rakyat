import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Tag, Percent } from 'lucide-react';
import { useAdmin, Promo } from './AdminContext';

export default function PromoManage() {
  const { promos, setPromos } = useAdmin();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPromo, setEditingPromo] = useState<Promo | null>(null);
  const [formData, setFormData] = useState<Partial<Promo>>({});

  const handleOpenAdd = () => {
    setEditingPromo(null);
    setFormData({ code: '', discount: '', type: 'percentage', maxUses: 10, used: 0, validUntil: '', status: 'active' });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (promo: Promo) => {
    setEditingPromo(promo);
    setFormData({ ...promo });
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    if (confirm("Apakah Anda yakin ingin menghapus promo ini?")) {
      setPromos(promos.filter(p => p.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingPromo) {
      setPromos(promos.map(p => p.id === editingPromo.id ? { ...p, ...formData } as Promo : p));
    } else {
      const newId = promos.length > 0 ? Math.max(...promos.map(p => p.id)) + 1 : 1;
      setPromos([...promos, { ...formData, id: newId } as Promo]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-serif text-sage-900">Manajemen Promo</h1>
          <p className="text-sage-500 text-sm mt-1">Kelola kode promo dan diskon.</p>
        </div>
        <button onClick={handleOpenAdd} className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors">
          <Plus className="w-4 h-4" />
          Buat Promo Baru
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {promos.map((promo) => (
          <div key={promo.id} className="bg-white rounded-xl shadow-sm border border-sage-200 p-6 relative overflow-hidden">
            <div className={`absolute top-0 right-0 w-16 h-16 transform translate-x-8 -translate-y-8 rotate-45 ${promo.status === 'active' ? 'bg-emerald-500' : 'bg-sage-300'}`}></div>
            
            <div className="flex items-start gap-4 mb-4">
              <div className="p-3 bg-primary-50 text-primary-600 rounded-lg">
                {promo.type === 'percentage' ? <Percent className="w-6 h-6 text-primary-600" /> : <Tag className="w-6 h-6 text-primary-600" />}
              </div>
              <div>
                <h3 className="text-lg font-bold text-sage-900">{promo.code}</h3>
                <p className="text-2xl font-serif text-primary-600 mt-1">{promo.discount}</p>
              </div>
            </div>
            
            <div className="space-y-2 mt-6 text-sm">
              <div className="flex justify-between text-sage-600">
                <span>Penggunaan:</span>
                <span className="font-medium text-sage-900">{promo.used} / {promo.maxUses}</span>
              </div>
              <div className="w-full bg-sage-100 rounded-full h-1.5 mt-1">
                <div 
                  className={`h-1.5 rounded-full ${promo.status === 'active' ? 'bg-primary-500' : 'bg-sage-400'}`} 
                  style={{ width: `${(promo.maxUses > 0 ? (promo.used / promo.maxUses) : 0) * 100}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-sage-600 pt-2">
                <span>Berlaku s/d:</span>
                <span className="font-medium text-sage-900">{new Date(promo.validUntil).toLocaleDateString('id-ID')}</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-sage-100 flex justify-end gap-3">
              <button onClick={() => handleOpenEdit(promo)} className="text-sage-400 hover:text-primary-600 transition-colors">
                <Edit2 className="w-4 h-4" />
              </button>
              <button onClick={() => handleDelete(promo.id)} className="text-sage-400 hover:text-rose-600 transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="px-6 py-4 border-b border-sage-200">
              <h3 className="text-lg font-medium text-sage-900">{editingPromo ? 'Edit Promo' : 'Buat Promo Baru'}</h3>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-sage-700 mb-1">Kode Promo</label>
                <input required type="text" value={formData.code || ''} onChange={e => setFormData({ ...formData, code: e.target.value })} className="w-full px-3 py-2 border border-sage-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-sage-700 mb-1">Tipe Diskon</label>
                  <select required value={formData.type || 'percentage'} onChange={e => setFormData({ ...formData, type: e.target.value as 'percentage' | 'fixed' })} className="w-full px-3 py-2 border border-sage-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500">
                    <option value="percentage">Persentase (%)</option>
                    <option value="fixed">Nominal (Rp)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-sage-700 mb-1">Nilai Diskon</label>
                  <input required type="text" value={formData.discount || ''} onChange={e => setFormData({ ...formData, discount: e.target.value })} placeholder="10% / Rp X" className="w-full px-3 py-2 border border-sage-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-sage-700 mb-1">Max Penggunaan</label>
                  <input required type="number" min="1" value={formData.maxUses || ''} onChange={e => setFormData({ ...formData, maxUses: Number(e.target.value) })} className="w-full px-3 py-2 border border-sage-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-sage-700 mb-1">Berlaku s/d</label>
                  <input required type="date" value={formData.validUntil || ''} onChange={e => setFormData({ ...formData, validUntil: e.target.value })} className="w-full px-3 py-2 border border-sage-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-sage-700 mb-1">Status</label>
                <select required value={formData.status || 'active'} onChange={e => setFormData({ ...formData, status: e.target.value as 'active' | 'exhausted' })} className="w-full px-3 py-2 border border-sage-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500">
                  <option value="active">Aktif</option>
                  <option value="exhausted">Habis / Nonaktif</option>
                </select>
              </div>
              <div className="pt-4 flex justify-end gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-medium text-sage-700 bg-white border border-sage-300 rounded-md hover:bg-sage-50 focus:outline-none">Batal</button>
                <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-md hover:bg-primary-700 focus:outline-none">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
