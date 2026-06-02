import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Search, CheckCircle, XCircle } from 'lucide-react';
import { useAdmin, Package } from './AdminContext';

export default function PackageManage() {
  const { packages, setPackages } = useAdmin();
  const [search, setSearch] = useState('');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPkg, setEditingPkg] = useState<Package | null>(null);
  const [formData, setFormData] = useState<Partial<Package>>({});

  const filtered = packages.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  const handleOpenAdd = () => {
    setEditingPkg(null);
    setFormData({ name: '', slug: '', description: '', price: 0, imageUrl: '', facilities: [''], images: [] });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (pkg: Package) => {
    setEditingPkg(pkg);
    setFormData({ ...pkg, images: pkg.images || (pkg.imageUrl ? [pkg.imageUrl] : []) });
    setIsModalOpen(true);
  };

  const handleAddFacility = () => {
    setFormData({ ...formData, facilities: [...(formData.facilities || []), ''] });
  };

  const handleFacilityChange = (idx: number, val: string) => {
    const newFacilities = [...(formData.facilities || [])];
    newFacilities[idx] = val;
    setFormData({ ...formData, facilities: newFacilities });
  };

  const handleRemoveFacility = (idx: number) => {
    const newFacilities = [...(formData.facilities || [])];
    newFacilities.splice(idx, 1);
    setFormData({ ...formData, facilities: newFacilities });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files) as File[];
      const newImages = filesArray.map(file => URL.createObjectURL(file));
      const updatedImages = [...(formData.images || []), ...newImages];
      setFormData({ 
        ...formData, 
        images: updatedImages,
        imageUrl: updatedImages[0] || formData.imageUrl || ''
      });
    }
  };

  const handleRemoveImage = (idx: number) => {
    const newImages = [...(formData.images || [])];
    newImages.splice(idx, 1);
    setFormData({
      ...formData,
      images: newImages,
      imageUrl: newImages[0] || ''
    });
  };

  const handleDelete = (id: number) => {
    if (confirm("Apakah Anda yakin ingin menghapus paket ini?")) {
      setPackages(packages.filter(p => p.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingPkg) {
      setPackages(packages.map(p => p.id === editingPkg.id ? { ...p, ...formData } as Package : p));
    } else {
      const newId = packages.length > 0 ? Math.max(...packages.map(p => p.id)) + 1 : 1;
      setPackages([...packages, { ...formData, id: newId } as Package]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-serif text-sage-900">Manajemen Paket</h1>
          <p className="text-sage-500 text-sm mt-1">Kelola katalog paket pernikahan.</p>
        </div>
        <button onClick={handleOpenAdd} className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors">
          <Plus className="w-4 h-4" />
          Tambah Paket
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-sage-200 overflow-hidden">
        <div className="p-4 border-b border-sage-200 bg-sage-50/50 flex justify-between items-center">
          <div className="relative max-w-xs w-full">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-sage-400" />
            <input 
              type="text" 
              placeholder="Cari paket..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-md border border-sage-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-sage-50/50 text-sage-600 font-medium">
              <tr>
                <th className="px-6 py-4">Nama Paket</th>
                <th className="px-6 py-4">Harga</th>
                <th className="px-6 py-4">Fasilitas (Total)</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sage-200">
              {filtered.map((pkg) => (
                <tr key={pkg.id} className="hover:bg-sage-50 transition-colors text-sage-800">
                  <td className="px-6 py-4 font-medium flex items-center gap-3">
                    <img src={pkg.imageUrl} alt={pkg.name} className="w-10 h-10 rounded-md object-cover border border-sage-200" />
                    {pkg.name}
                  </td>
                  <td className="px-6 py-4">Rp {pkg.price.toLocaleString('id-ID')}</td>
                  <td className="px-6 py-4">{pkg.facilities.length} item</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <CheckCircle className="w-3.5 h-3.5" /> Aktif
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-3">
                      <button onClick={() => handleOpenEdit(pkg)} className="text-sage-400 hover:text-primary-600 transition-colors" title="Edit">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(pkg.id)} className="text-sage-400 hover:text-rose-600 transition-colors" title="Hapus">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-sage-500">
                    Tidak ada paket yang ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 border-b border-sage-200 shrink-0">
              <h3 className="text-lg font-medium text-sage-900">{editingPkg ? 'Edit Paket' : 'Tambah Paket'}</h3>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1">
              <div>
                <label className="block text-sm font-medium text-sage-700 mb-1">Nama Paket</label>
                <input required type="text" value={formData.name || ''} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full px-3 py-2 border border-sage-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-sage-700 mb-1">Harga (Rp)</label>
                <input required type="number" value={formData.price || ''} onChange={e => setFormData({ ...formData, price: Number(e.target.value) })} className="w-full px-3 py-2 border border-sage-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-sage-700 mb-1">Deskripsi Paket</label>
                <textarea required rows={3} value={formData.description || ''} onChange={e => setFormData({ ...formData, description: e.target.value })} className="w-full px-3 py-2 border border-sage-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-sage-700 mb-2">Fasilitas</label>
                <div className="space-y-2">
                  {formData.facilities?.map((facility, idx) => (
                    <div key={idx} className="flex gap-2 items-center">
                      <input required type="text" value={facility} onChange={e => handleFacilityChange(idx, e.target.value)} placeholder={`Fasilitas ${idx + 1}`} className="flex-1 px-3 py-2 border border-sage-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500" />
                      {formData.facilities && formData.facilities.length > 1 && (
                        <button type="button" onClick={() => handleRemoveFacility(idx)} className="p-2 text-rose-500 hover:bg-rose-50 rounded-md transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button type="button" onClick={handleAddFacility} className="flex items-center gap-2 text-sm text-primary-600 font-medium hover:text-primary-700 mt-2">
                    <Plus className="w-4 h-4" /> Tambah Fasilitas
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-sage-700 mb-2">Foto Paket</label>
                <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="w-full text-sm text-sage-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100 mb-4" />
                {formData.images && formData.images.length > 0 && (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-4 mt-2">
                    {formData.images.map((img, idx) => (
                      <div key={idx} className="relative aspect-square rounded-md overflow-hidden border border-sage-200 group">
                        <img src={img} alt={`Preview ${idx + 1}`} className="w-full h-full object-cover" />
                        <button type="button" onClick={() => handleRemoveImage(idx)} className="absolute top-1 right-1 p-1.5 bg-white/90 rounded-md text-rose-600 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="pt-4 flex justify-end gap-3 shrink-0">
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
