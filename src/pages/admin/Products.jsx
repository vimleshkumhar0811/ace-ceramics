import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Plus, Edit, Trash2, Search, X, Save, Upload, Image as ImageIcon, AlertCircle } from 'lucide-react'
import Section, { Container } from '../../components/common/Section'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import { useAuth } from '../../hooks/useAuth'
import { api } from '../../services/api'

const AdminProducts = () => {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  
  // CRUD Modal State
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [formData, setFormData] = useState({ 
    name: '', 
    category: '', 
    category_slug: '',
    sizes: '', 
    description: '',
    image: '',
    surface: '',
    space: '',
    features: ''
  })
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState('')
  const [uploading, setUploading] = useState(false)
  const [formError, setFormError] = useState('')

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/admin')
      return
    }
    const fetchData = async () => {
      setLoading(true)
      try {
        const [productsData, categoriesData] = await Promise.all([
          api.getProducts(),
          api.getCategories()
        ])
        setProducts(productsData)
        setCategories(categoriesData)
      } catch (err) {
        console.error('Failed to fetch data:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [isAuthenticated, navigate])

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleOpenModal = (product = null) => {
    console.log('Opening modal for product:', product)
    setEditingProduct(product)
    if (product) {
      setFormData({ 
        name: product.name, 
        category: product.category || '', 
        category_slug: product.category_slug || '',
        sizes: product.sizes?.join(', ') || '', 
        description: product.description || '',
        image: product.image || '',
        surface: product.surface || '',
        space: product.space || '',
        features: product.features?.join(', ') || ''
      })
      setImagePreview(product.image || '')
    } else {
      setFormData({ 
        name: '', 
        category: '', 
        category_slug: '',
        sizes: '', 
        description: '',
        image: '',
        surface: '',
        space: '',
        features: ''
      })
      setImagePreview('')
    }
    setImageFile(null)
    setIsModalOpen(true)
    setFormError('')
    document.body.style.overflow = 'hidden'
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingProduct(null)
    setFormData({ 
      name: '', 
      category: '', 
      category_slug: '',
      sizes: '', 
      description: '',
      image: '',
      surface: '',
      space: '',
      features: ''
    })
    setImageFile(null)
    setImagePreview('')
    setFormError('')
    document.body.style.overflow = 'unset'
  }

  const handleCategoryChange = (e) => {
    const selectedSlug = e.target.value
    console.log('Category selected:', selectedSlug)
    const selectedCategory = categories.find(cat => cat.slug === selectedSlug)
    setFormError('')
    
    setFormData({
      ...formData,
      category_slug: selectedSlug,
      category: selectedCategory ? selectedCategory.name : '',
      sizes: '',
      surface: '',
      space: ''
    })
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setImageFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

const handleSave = async (e) => {
  e.preventDefault()
  console.log('Form submit clicked')
  console.log('Form data:', formData)
  console.log('Image file:', imageFile)
  
  setFormError('')
  
  // Validation
  if (!formData.category_slug) {
    setFormError('Please select a category')
    return
  }
  
  if (!formData.name.trim()) {
    setFormError('Please enter a product name')
    return
  }
  
  if (!formData.description.trim()) {
    setFormError('Please enter a description')
    return
  }

  setUploading(true)
  
  try {
    let imageUrl = formData.image
    
    // Upload new image if selected
    if (imageFile) {
      console.log('Uploading image...')
      imageUrl = await api.uploadImage(imageFile, 'products')
      console.log('Image uploaded:', imageUrl)
    }

    const sizesArray = formData.sizes.split(',').map(s => s.trim()).filter(Boolean)
    const featuresArray = formData.features.split(',').map(f => f.trim()).filter(Boolean)
    
    // ✅ FIX: Remove 'category' from productData - it's not a column in the table
    const productData = {
      name: formData.name,
      // category: formData.category,  ← REMOVE THIS LINE
      category_slug: formData.category_slug,
      sizes: sizesArray,
      description: formData.description,
      image: imageUrl,
      surface: formData.surface,
      space: formData.space,
      features: featuresArray
    }
    
    console.log('Saving product:', productData)
    
    if (editingProduct) {
      console.log('Updating product ID:', editingProduct.id)
      await api.updateProduct(editingProduct.id, productData)
    } else {
      console.log('Creating new product')
      await api.createProduct(productData)
    }
    
    console.log('Product saved successfully')
    handleCloseModal()
    const updatedProducts = await api.getProducts()
    setProducts(updatedProducts)
  } catch (err) {
    console.error('Failed to save product:', err)
    setFormError('Failed to save product: ' + err.message)
  } finally {
    setUploading(false)
  }
}

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await api.deleteProduct(id)
        setProducts(prev => prev.filter(p => p.id !== id))
      } catch (err) {
        console.error('Failed to delete product:', err)
        alert('Failed to delete product.')
      }
    }
  }

  // Determine which filter field to show based on category
  const getFilterField = () => {
    if (formData.category_slug === 'by-size') {
      return (
        <Input 
          key="sizes"
          label="Sizes (comma separated) *"
          value={formData.sizes} 
          onChange={(e) => setFormData({...formData, sizes: e.target.value})} 
          placeholder="e.g., 600x600, 800x800" 
          required 
        />
      )
    } else if (formData.category_slug === 'by-surface') {
      return (
        <Input 
          key="surface"
          label="Surface *" 
          value={formData.surface} 
          onChange={(e) => setFormData({...formData, surface: e.target.value})} 
          placeholder="e.g., Glossy, Matte, Polished"
          required
        />
      )
    } else if (formData.category_slug === 'by-space') {
      return (
        <Input 
          key="space"
          label="Space *" 
          value={formData.space} 
          onChange={(e) => setFormData({...formData, space: e.target.value})} 
          placeholder="e.g., Living Room, Bathroom, Kitchen"
          required
        />
      )
    }
    return null
  }

  return (
    <>
      <Helmet>
        <title>Manage Products - Admin</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="min-h-screen bg-main">
        <header className="bg-card border-b border-primary/10 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-main">Manage Products</h1>
                <p className="text-primary/70 text-sm mt-1">Add, edit, or remove products</p>
              </div>
              <Button onClick={() => navigate('/admin/dashboard')} variant="outline" className="border-primary/20 hover:bg-primary/5 text-primary w-full sm:w-auto">
                Back to Dashboard
              </Button>
            </div>
          </div>
        </header>

        <Section padding="py-8" bgColor="main">
          <Container>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div className="relative w-full sm:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-primary/60" size={20} />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-card border border-primary/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary text-main placeholder-primary/50 transition-all"
                />
              </div>
              <Button onClick={() => handleOpenModal()} className="w-full sm:w-auto">
                Add New Product
              </Button>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card rounded-xl border border-primary/10 card-shadow overflow-hidden"
            >
              {loading ? (
                <div className="p-12 text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto" />
                  <p className="text-primary/70 mt-4">Loading products...</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[800px]">
                    <thead className="bg-main">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-primary/70 uppercase tracking-wider">Product</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-primary/70 uppercase tracking-wider">Category</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-primary/70 uppercase tracking-wider">Filter</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-primary/70 uppercase tracking-wider">Description</th>
                        <th className="px-6 py-4 text-right text-xs font-semibold text-primary/70 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-primary/10">
                      {filteredProducts.length === 0 ? (
                        <tr>
                          <td colSpan="5" className="px-6 py-12 text-center text-primary/70">
                            No products found matching your search.
                          </td>
                        </tr>
                      ) : (
                        filteredProducts.map((product) => (
                          <motion.tr 
                            key={product.id} 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="hover:bg-primary/5 transition-colors"
                          >
                            <td className="px-6 py-4">
                              <div className="flex items-center">
                                <img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg object-cover mr-4 border border-primary/10" />
                                <div>
                                  <p className="font-semibold text-main">{product.name}</p>
                                 </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium border border-primary/20">
                                {product.category}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-primary/80">
                              {product.sizes?.join(', ') || product.surface || product.space || 'N/A'}
                            </td>
                            <td className="px-6 py-4 text-sm text-primary/80">
                               <p className="text-sm text-primary/70 truncate max-w-xs">{product.description}</p>
                               
                            </td>
                            <td className="px-6 py-4 text-right">
                              <div className="flex justify-end space-x-2">
                                <button onClick={() => handleOpenModal(product)} className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors" title="Edit">
                                  <Edit size={18} />
                                </button>
                                <button onClick={() => handleDelete(product.id)} className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors" title="Delete">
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
              )}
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
              onClick={(e) => {
                if (e.target === e.currentTarget) handleCloseModal()
              }}
            >
              <motion.div 
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                className="bg-card w-full max-w-2xl rounded-2xl border border-primary/10 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
              >
                {/* Header - Fixed */}
                <div className="flex justify-between items-center p-6 border-b border-primary/10 flex-shrink-0">
                  <h3 className="text-xl font-bold text-main">{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
                  <button onClick={handleCloseModal} className="text-primary/70 hover:text-main transition-colors p-1 rounded-lg hover:bg-primary/5">
                    <X size={24} />
                  </button>
                </div>

                {/* Form Content - Scrollable */}
                <div className="overflow-y-auto p-6 flex-1">
                  {/* Form Error Alert */}
                  {formError && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mb-4 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-600"
                    >
                      <AlertCircle size={20} />
                      <span className="text-sm font-medium">{formError}</span>
                    </motion.div>
                  )}

                  <form id="product-form" className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input 
                        label="Product Name *" 
                        value={formData.name} 
                        onChange={(e) => {
                          setFormData({...formData, name: e.target.value})
                          setFormError('')
                        }} 
                        required 
                      />
                      
                      {/* Category Dropdown */}
                      <div>
                        <label className="block text-sm font-semibold text-main mb-2">Category *</label>
                        <select
                          value={formData.category_slug}
                          onChange={handleCategoryChange}
                          className={`w-full px-4 py-3 bg-main border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary text-main transition-all ${
                            !formData.category_slug ? 'border-red-400' : 'border-primary/20'
                          }`}
                          required
                        >
                          <option value="">Select a category</option>
                          {categories.map((category) => (
                            <option key={category.id} value={category.slug}>
                              {category.name}
                            </option>
                          ))}
                        </select>
                        {!formData.category_slug && (
                          <p className="mt-1 text-xs text-red-500">Category is required</p>
                        )}
                      </div>
                    </div>

                    {/* Conditional Filter Field based on Category */}
                    <AnimatePresence mode="wait">
                      {formData.category_slug && (
                        <motion.div
                          key={formData.category_slug}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          {getFilterField()}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <Input 
                      label="Features (comma separated)" 
                      value={formData.features} 
                      onChange={(e) => setFormData({...formData, features: e.target.value})} 
                      placeholder="e.g., Waterproof, Anti-slip, Durable"
                    />

                    {/* Image Upload */}
                    <div>
                      <label className="block text-sm font-semibold text-main mb-2">Product Image</label>
                      <div className="border-2 border-dashed border-primary/20 rounded-xl p-6 text-center hover:border-primary/40 transition-colors">
                        {imagePreview ? (
                          <div className="relative">
                            <img src={imagePreview} alt="Preview" className="max-h-48 mx-auto rounded-lg object-cover" />
                            <button
                              type="button"
                              onClick={() => {
                                setImageFile(null)
                                setImagePreview('')
                              }}
                              className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 shadow-lg"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        ) : (
                          <div className="py-4">
                            <ImageIcon className="mx-auto h-12 w-12 text-primary/40" />
                            <p className="mt-2 text-sm text-primary/70">Click to upload an image</p>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleImageChange}
                              className="hidden"
                              id="image-upload"
                            />
                            <label
                              htmlFor="image-upload"
                              className="mt-2 inline-flex items-center px-4 py-2 border border-primary/30 text-sm font-medium rounded-lg text-primary hover:bg-primary/5 cursor-pointer transition-colors"
                            >
                              <Upload size={16} className="mr-2" />
                              Choose Image
                            </label>
                          </div>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-main mb-2">Description *</label>
                      <textarea 
                        value={formData.description} 
                        onChange={(e) => {
                          setFormData({...formData, description: e.target.value})
                          setFormError('')
                        }} 
                        className={`w-full px-4 py-3 bg-main border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30 text-main placeholder-primary/50 transition-all resize-none ${
                          !formData.description.trim() && formError ? 'border-red-400' : 'border-primary/20'
                        }`}
                        rows={3}
                        required
                      />
                    </div>
                  </form>
                </div>

                {/* Footer - Fixed */}
                <div className="border-t border-primary/10 p-6 flex gap-3 flex-shrink-0 bg-main/50">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={handleCloseModal} 
                    className="flex-1 border-primary/20 text-primary hover:bg-primary/5"
                  >
                    Cancel
                  </Button>
                  <Button 
                    type="button"
                    onClick={handleSave}
                    disabled={uploading || !formData.category_slug || !formData.name.trim() || !formData.description.trim()}
                    className="flex-1"
                  >
                    {uploading ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Uploading...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        <Save size={18} /> {editingProduct ? 'Update' : 'Create'}
                      </span>
                    )}
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}

export default AdminProducts