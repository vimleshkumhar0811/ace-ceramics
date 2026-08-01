import { supabase, TABLES } from './supabase'

export const api = {
  // === COMPANY STATS ===
  getCompanyStats: async () => {
    const { data, error } = await supabase
      .from(TABLES.COMPANY_STATS)
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1)
      .single()
    
    if (error) {
      console.error('Error fetching company stats:', error)
      return null
    }
    return data
  },

  updateCompanyStats: async (statsData) => {
    const { id, created_at, updated_at, ...updateData } = statsData;
    const cleanData = Object.fromEntries(
      Object.entries(updateData).filter(([key, value]) => key && key.trim() !== '')
    );
    
    const { data, error } = await supabase
      .from(TABLES.COMPANY_STATS)
      .update(cleanData)
      .eq('id', 1)
      .select()
      .single()
    
    if (error) {
      console.error('Error updating company stats:', error)
      throw error
    }
    return data
  },

  // === CATEGORIES CRUD ===
  getCategories: async () => {
    const { data, error } = await supabase
      .from(TABLES.CATEGORIES)
      .select('*')
      .order('name', { ascending: true })
    
    if (error) {
      console.error('Error fetching categories:', error)
      return []
    }
    return data || []
  },

  createCategory: async (categoryData) => {
    const { data, error } = await supabase
      .from(TABLES.CATEGORIES)
      .insert([categoryData])
      .select()
      .single()
    
    if (error) {
      console.error('Error creating category:', error)
      throw error
    }
    return data
  },

  updateCategory: async (id, categoryData) => {
    const { data, error } = await supabase
      .from(TABLES.CATEGORIES)
      .update(categoryData)
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Error updating category:', error)
      throw error
    }
    return data
  },

  deleteCategory: async (id) => {
    const { error } = await supabase
      .from(TABLES.CATEGORIES)
      .delete()
      .eq('id', id)
    
    if (error) {
      console.error('Error deleting category:', error)
      throw error
    }
    return true
  },

  // === PRODUCTS CRUD ===
  getProducts: async () => {
    const { data, error } = await supabase
      .from(TABLES.PRODUCTS)
      .select(`
        *,
        categories ( name, slug )
      `)
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching products:', error)
      return []
    }
    
    return (data || []).map(product => ({
      ...product,
      category: product.categories?.name || 'Uncategorized',
      category_slug: product.category_slug
    }))
  },

  createProduct: async (productData) => {
    const { data, error } = await supabase
      .from(TABLES.PRODUCTS)
      .insert([productData])
      .select()
      .single()
    
    if (error) {
      console.error('Error creating product:', error)
      throw error
    }
    return data
  },

  updateProduct: async (id, productData) => {
    const { data, error } = await supabase
      .from(TABLES.PRODUCTS)
      .update(productData)
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Error updating product:', error)
      throw error
    }
    return data
  },

  deleteProduct: async (id) => {
    const { error } = await supabase
      .from(TABLES.PRODUCTS)
      .delete()
      .eq('id', id)
    
    if (error) {
      console.error('Error deleting product:', error)
      throw error
    }
    return true
  },

  getProductById: async (id) => {
    const { data, error } = await supabase
      .from(TABLES.PRODUCTS)
      .select(`
        *,
        categories ( name, slug )
      `)
      .eq('id', parseInt(id))
      .single()
    
    if (error) {
      console.error('Error fetching product:', error)
      return null
    }
    
    return data ? {
      ...data,
      category: data.categories?.name || 'Uncategorized'
    } : null
  },

  getProductsByFilter: async (filterType, filterValue) => {
    let query = supabase.from(TABLES.PRODUCTS).select(`
      *,
      categories ( name, slug )
    `)
    
    if (filterType === 'surface') {
      query = query.eq('surface', filterValue)
    } else if (filterType === 'space') {
      query = query.eq('space', filterValue)
    } else if (filterType === 'category') {
      query = query.eq('category_slug', filterValue)
    }
    
    const { data, error } = await query.order('created_at', { ascending: false })
    if (error) {
      console.error('Error filtering products:', error)
      return []
    }
    
    return (data || []).map(product => ({
      ...product,
      category: product.categories?.name || 'Uncategorized'
    }))
  },

  // === IMAGE UPLOAD ===
  uploadImage: async (file, bucket = 'products') => {
    const fileExt = file.name.split('.').pop()
    const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`
    const filePath = `${fileName}`

    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false
      })

    if (error) {
      console.error('Error uploading image:', error)
      throw error
    }

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from(bucket)
      .getPublicUrl(filePath)

    return publicUrl
  },

  deleteImage: async (imageUrl, bucket = 'products') => {
    try {
      // Extract file path from URL
      const urlParts = imageUrl.split('/')
      const filePath = urlParts[urlParts.length - 1]
      
      const { error } = await supabase.storage
        .from(bucket)
        .remove([filePath])

      if (error) {
        console.error('Error deleting image:', error)
        throw error
      }
      return true
    } catch (err) {
      console.error('Error in deleteImage:', err)
      return false
    }
  },

  // === INQUIRIES ===
  submitInquiry: async (formData) => {
    const { data, error } = await supabase
      .from(TABLES.INQUIRIES)
      .insert([{
        name: formData.name,
        email: formData.email,
        phone: formData.phone || null,
        company: formData.company || null,
        product_interest: formData.product_interest || 'General',
        message: formData.message,
        status: 'new'
      }])
      .select()
    
    if (error) {
      console.error('Error submitting inquiry:', error)
      throw error
    }
    return data[0]
  },

  getInquiries: async () => {
    const { data, error } = await supabase
      .from(TABLES.INQUIRIES)
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching inquiries:', error)
      return []
    }
    return data || []
  },

  updateInquiryStatus: async (id, status) => {
    const { data, error } = await supabase
      .from(TABLES.INQUIRIES)
      .update({ status })
      .eq('id', id)
      .select()
    
    if (error) {
      console.error('Error updating inquiry:', error)
      throw error
    }
    return data[0]
  },

  deleteInquiry: async (id) => {
    const { error } = await supabase
      .from(TABLES.INQUIRIES)
      .delete()
      .eq('id', id)
    
    if (error) {
      console.error('Error deleting inquiry:', error)
      throw error
    }
    return true
  },

  // === ADMIN AUTH ===
  login: async (email, password) => {
    try {
      const { data, error } = await supabase
        .from(TABLES.ADMIN_USERS)
        .select('*')
        .eq('email', email)
        .single()
      
      if (error && error.code === 'PGRST116') {
        return { success: false, error: 'User not found' }
      }
      
      if (error) {
        console.error('Supabase Error:', error)
        return { success: false, error: 'Database error' }
      }
      
      if (data.password_hash !== password) {
        return { success: false, error: 'Invalid password' }
      }
      
      return { 
        success: true, 
        user: { email: data.email, role: data.role } 
      }
      
    } catch (err) {
      console.error('Login Exception:', err)
      return { success: false, error: 'Connection failed' }
    }
  }
}