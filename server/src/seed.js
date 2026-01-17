import { Product } from './models/Product.js'
import { User } from './models/User.js'
import { hashPassword } from './auth.js'
import { config } from './config.js'

const seededProducts = [
  {
    sku: 'NIKE-AM-001',
    name: 'Nike Air Max Pulse',
    category: 'Sneakers',
    imageUrl:
      'https://images.unsplash.com/photo-1528701800489-20be9c1bbf01?auto=format&fit=crop&w=1200&q=70',
    price: 8999,
    stock: 16,
    active: true,
    description:
      'Breathable upper, responsive cushioning, and everyday comfort. A solid pick for daily wear and long walks.',
  },
  {
    sku: 'CASIO-AE-002',
    name: 'Casio Vintage Digital',
    category: 'Watches',
    imageUrl:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=70',
    price: 2499,
    stock: 40,
    active: true,
    description: 'Classic digital style with everyday durability. Lightweight, reliable, and timeless.',
  },
  {
    sku: 'SONY-WH-003',
    name: 'Sony Wireless Headphones',
    category: 'Audio',
    imageUrl:
      'https://images.unsplash.com/photo-1518441988747-6add0e6f01b7?auto=format&fit=crop&w=1200&q=70',
    price: 12999,
    stock: 9,
    active: true,
    description: 'Balanced sound with strong bass and long battery life. Great for calls and commuting.',
  },
  {
    sku: 'URBN-BP-004',
    name: 'Urban Laptop Backpack 15"',
    category: 'Bags',
    imageUrl:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=70',
    price: 1899,
    stock: 55,
    active: true,
    description: 'Water-resistant fabric, padded laptop sleeve, and roomy compartments for daily carry.',
  },
  {
    sku: 'KEY-MECH-005',
    name: 'Mechanical Keyboard (Hot-swap)',
    category: 'Accessories',
    imageUrl:
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=70',
    price: 5499,
    stock: 22,
    active: true,
    description: 'Tactile feel with hot-swappable switches. Clean aesthetics and sturdy build.',
  },
  {
    sku: 'BASIC-TS-006',
    name: 'Premium Cotton T-Shirt',
    category: 'Clothing',
    imageUrl:
      'https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=1200&q=70',
    price: 799,
    stock: 80,
    active: true,
    description: 'Soft combed cotton, modern fit, and breathable feel. Your daily staple tee.',
  },
  {
    sku: 'FRAG-EDP-007',
    name: 'Eau de Parfum (100ml)',
    category: 'Grooming',
    imageUrl:
      'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1200&q=70',
    price: 1999,
    stock: 28,
    active: true,
    description: 'Fresh citrus top notes with a warm woody base. Long-lasting daily fragrance.',
  },
  {
    sku: 'SUN-UV-008',
    name: 'UV400 Sunglasses',
    category: 'Accessories',
    imageUrl:
      'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1200&q=70',
    price: 1199,
    stock: 14,
    active: true,
    description: 'Polarized lenses with UV400 protection and lightweight frame for all-day comfort.',
  },
]

export async function seedIfEmpty() {
  if (!config.seedDemo) return

  const userCount = await User.countDocuments()
  if (userCount === 0) {
    const adminHash = await hashPassword('admin123')
    const userHash = await hashPassword('user123')

    await User.create([
      { email: 'admin@shopping.local', name: 'Admin', passwordHash: adminHash, role: 'admin' },
      { email: 'user@shopping.local', name: 'Customer', passwordHash: userHash, role: 'user' },
    ])
  }

  const productCount = await Product.countDocuments()
  if (productCount === 0) {
    await Product.create(seededProducts)
  }
}
