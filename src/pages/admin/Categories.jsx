import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Plus, Edit, Trash2, X, Save, ArrowLeft } from 'lucide-react'
import Section, { Container } from '../../components/common/Section'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import { api } from '../../services/api'

const Categories = () => {
  const navigate = useNavigate()
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState(null)
  const [formData, setFormData] = useState({ name: '', slug: '' })
  const [message, setMessage] = useState({ type: '', text: '' })

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    setLoading(true)
    try {
      const data = await api.getCategories()
      setCategories(data)
    } catch (err) {
      console.error('Failed to fetch categories:', err)
      setMessage({ type: 'error', text: 'Failed to load categories.' })
    } finally {
      setLoading(false)
    }
  }

  // Auto-generate slug from name
  const handleNameChange = (e) => {
    const name = e.target.value
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
    setFormData({ ...formData, name, slug })
  }

  const handleOpenModal = (category = null) => {
    setEditingCategory(category)
    if (category) {
      setFormData({ name: category.name, slug: category.slug })
    } else {
      setFormData({ name: '', slug: '' })
    }
    setIsModalOpen(true)
    setMessage({ type: '', text: '' })
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingCategory(null)
    setFormData({ name: '', slug: '' })
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (editingCategory) {
        await api.updateCategory(editingCategory.id, formData)
        setMessage({ type: 'success', text: 'Category updated successfully!' })
      } else {
        await api.createCategory(formData)
        setMessage({ type: 'success', text: 'Category created successfully!' })
      }
      handleCloseModal()
      fetchCategories()
    } catch (err) {
      console.error('Failed to save category:', err)
      setMessage({ type: 'error', text: 'Failed to save category. Check Supabase RLS policies.' })
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      try {
        await api.deleteCategory(id)
        setMessage({ type: 'success', text: 'Category deleted successfully!' })
        fetchCategories()
      } catch (err) {
        console.error('Failed to delete category:', err)
        setMessage({ type: 'error', text: 'Failed to delete category.' })
      }
    }
  }

  if (loading && categories.length === 0) {
    return (
      <div className="min-h-screen bg-main flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>Manage Categories - Admin</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="min-h-screen bg-main">
        <header className="bg-card border-b border-primary/10 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center space-x-4">
              <button onClick={() => navigate('/admin/dashboard')} className="p-2 hover:bg-primary/5 rounded-lg text-primary/70 hover:text-main transition-colors">
                <ArrowLeft size={20} />
              </button>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-main">Manage Categories</h1>
                <p className="text-primary/70 text-sm mt-1">Add, edit, or remove product categories</p>
              </div>
            </div>
          </div>
        </header>

        <Section padding="py-8" bgColor="main">
          <Container>
            {message.text && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mb-6 p-4 rounded-xl flex items-center gap-3 ${
                  message.type === 'success' ? 'bg-primary/10 text-primary border border-primary/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'
                }`}
              >
                {message.type === 'success' ? 'Success' : 'Error'}: {message.text}
              </motion.div>
            )}

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-main">All Categories</h2>
              <Button onClick={() => handleOpenModal()}>
                <Plus size={18} className="mr-2" /> Add New Category
              </Button>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card rounded-xl border border-primary/10 card-shadow overflow-hidden"
            >
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                  <thead className="bg-main">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-primary/70 uppercase tracking-wider">Name</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-primary/70 uppercase tracking-wider">Slug</th>
                      <th className="px-6 py-4 text-right text-xs font-semibold text-primary/70 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-primary/10">
                    {categories.length === 0 ? (
                      <tr>
                        <td colSpan="3" className="px-6 py-12 text-center text-primary/70">
                          No categories found.
                        </td>
                      </tr>
                    ) : (
                      categories.map((category) => (
                        <motion.tr 
                          key={category.id} 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="hover:bg-primary/5 transition-colors"
                        >
                          <td className="px-6 py-4 font-semibold text-main">{category.name}</td>
                          <td className="px-6 py-4 text-sm text-primary/70 font-mono">{category.slug}</td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex justify-end space-x-2">
                              <button onClick={() => handleOpenModal(category)} className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors" title="Edit">
                                <Edit size={18} />
                              </button>
                              <button onClick={() => handleDelete(category.id)} className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors" title="Delete">
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </td>
                        </motion.tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </Container>
        </Section>

        {/* CRUD Modal */}
        <AnimatePresence>
          {isModalOpen && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-main/80 backdrop-blur-sm p-4"
            >
              <motion.div 
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-card w-full max-w-lg rounded-2xl border border-primary/10 shadow-2xl p-6"
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-main">{editingCategory ? 'Edit Category' : 'Add New Category'}</h3>
                  <button onClick={handleCloseModal} className="text-primary/70 hover:text-main transition-colors">
                    <X size={24} />
                  </button>
                </div>
                <form onSubmit={handleSave} className="space-y-4">
                  <Input 
                    label="Category Name" 
                    value={formData.name} 
                    onChange={handleNameChange} 
                    required 
                  />
                  <Input 
                    label="Slug (Auto-generated)" 
                    value={formData.slug} 
                    onChange={(e) => setFormData({...formData, slug: e.target.value})} 
                    required 
                  />
                  <div className="flex gap-3 pt-4">
                    <Button type="button" variant="outline" onClick={handleCloseModal} className="flex-1 border-primary/20 text-primary hover:bg-primary/5">
                      Cancel
                    </Button>
                    <Button type="submit" className="flex-1" disabled={saving}>
                      {saving ? 'Saving...' : (
                        <span className="flex items-center justify-center gap-2">
                          <Save size={18} /> {editingCategory ? 'Update' : 'Create'}
                        </span>
                      )}
                    </Button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}

export default Categories