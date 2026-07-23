import { supabase, TABLES } from './supabase'

export const api = {
  // === PRODUCTS ===
  getProducts: async () => {
    // Fetch products AND join with categories to get the category name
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
    
    // Map the nested category object to a simple string for easier frontend use
    return (data || []).map(product => ({
      ...product,
      category: product.categories?.name || 'Uncategorized',
      category_slug: product.category_slug
    }))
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

  // === CATEGORIES ===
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

  // === INQUIRIES ===
  submitInquiry: async (formData) => {
    const { data, error } = await supabase
      .from(TABLES.INQUIRIES)
      .insert([{
        name: formData.name,
        email: formData.email,
        phone: formData.phone || null,
        company: formData.company || null,
        product_interest: formData.product || null,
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

  // === ADMIN AUTH ===
 login: async (email, password) => {
  try {
    // 1. Try to fetch the user
    const { data, error } = await supabase
      .from(TABLES.ADMIN_USERS)
      .select('*')
      .eq('email', email)
      .single() // This throws PGRST116 if not found
    
    // 2. Handle the "Not Found" error specifically
    if (error && error.code === 'PGRST116') {
      return { success: false, error: 'User not found' }
    }
    
    // 3. Handle other errors (like RLS permission issues)
    if (error) {
      console.error('Supabase Error:', error)
      return { success: false, error: 'Database error' }
    }
    
    // 4. Check Password (Plain text comparison for now)
    if (data.password_hash !== password) {
      return { success: false, error: 'Invalid password' }
    }
    
    // 5. Success
    return { 
      success: true, 
      user: { email: data.email, role: data.role } 
    }
    
  } catch (err) {
    console.error('Login Exception:', err)
    return { success: false, error: 'Connection failed' }
  }
},
}