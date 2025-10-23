import { useState } from 'react'
import { Search, DollarSign, Star, TrendingUp } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import './App.css'

interface Product {
  id: number
  name: string
  price: number
  rating: number
  reviews: number
  image: string
  category: string
  prime: boolean
}

function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'price-high' | 'price-low' | 'rating'>('price-high')

  const expensiveProducts: Product[] = [
    {
      id: 1,
      name: "Apple MacBook Pro 16-inch M3 Max, 128GB RAM, 8TB SSD",
      price: 7199,
      rating: 4.8,
      reviews: 1247,
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop",
      category: "Electronics",
      prime: true
    },
    {
      id: 2,
      name: "Sony A7R V Full-Frame Mirrorless Camera with 24-70mm Lens",
      price: 4998,
      rating: 4.9,
      reviews: 892,
      image: "https://images.unsplash.com/photo-1606980707986-8e5d2f0e6a9f?w=400&h=300&fit=crop",
      category: "Electronics",
      prime: true
    },
    {
      id: 3,
      name: "Herman Miller Aeron Chair - Fully Loaded, Size C",
      price: 1895,
      rating: 4.7,
      reviews: 3421,
      image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=400&h=300&fit=crop",
      category: "Furniture",
      prime: false
    },
    {
      id: 4,
      name: "LG OLED evo C3 97-Inch 4K Smart TV",
      price: 24999,
      rating: 4.9,
      reviews: 567,
      image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop",
      category: "Electronics",
      prime: true
    },
    {
      id: 5,
      name: "Rolex Submariner Date 41mm Oystersteel Watch",
      price: 14300,
      rating: 5.0,
      reviews: 234,
      image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&h=300&fit=crop",
      category: "Watches",
      prime: false
    },
    {
      id: 6,
      name: "DJI Inspire 3 Professional Drone with Zenmuse X9-8K Camera",
      price: 16499,
      rating: 4.8,
      reviews: 445,
      image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&h=300&fit=crop",
      category: "Electronics",
      prime: true
    },
    {
      id: 7,
      name: "Peloton Bike+ Premium Package with Accessories",
      price: 2695,
      rating: 4.6,
      reviews: 8934,
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop",
      category: "Fitness",
      prime: true
    },
    {
      id: 8,
      name: "Bose Professional F1 Model 812 Flexible Array Loudspeaker",
      price: 1499,
      rating: 4.7,
      reviews: 678,
      image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400&h=300&fit=crop",
      category: "Electronics",
      prime: false
    },
    {
      id: 9,
      name: "Viking Professional 5 Series 48-Inch Gas Range",
      price: 8999,
      rating: 4.8,
      reviews: 321,
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
      category: "Appliances",
      prime: false
    },
    {
      id: 10,
      name: "Steinway & Sons Model D Concert Grand Piano",
      price: 189100,
      rating: 5.0,
      reviews: 89,
      image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400&h=300&fit=crop",
      category: "Musical Instruments",
      prime: false
    },
    {
      id: 11,
      name: "Leica M11-P Rangefinder Camera Body",
      price: 8995,
      rating: 4.9,
      reviews: 156,
      image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=300&fit=crop",
      category: "Electronics",
      prime: true
    },
    {
      id: 12,
      name: "La Cornue CornuFé 110 Dual Fuel Range",
      price: 15950,
      rating: 4.9,
      reviews: 78,
      image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400&h=300&fit=crop",
      category: "Appliances",
      prime: false
    }
  ]

  const filteredProducts = expensiveProducts
    .filter(product => 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'price-high') return b.price - a.price
      if (sortBy === 'price-low') return a.price - b.price
      return b.rating - a.rating
    })

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-slate-900 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <DollarSign className="w-8 h-8 text-yellow-400" />
              <h1 className="text-3xl font-bold">Luxury Amazon Search</h1>
            </div>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              <TrendingUp className="w-4 h-4 mr-2" />
              Premium Items
            </Badge>
          </div>
          
          {/* Search Bar */}
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
              <Input
                type="text"
                placeholder="Search expensive products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 py-6 text-lg bg-white"
              />
            </div>
            <Button 
              variant="secondary" 
              className="px-6 py-6 text-lg"
              onClick={() => setSearchQuery('')}
            >
              Clear
            </Button>
          </div>
        </div>
      </header>

      {/* Filters */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex gap-2 items-center">
          <span className="text-slate-700 font-medium">Sort by:</span>
          <Button
            variant={sortBy === 'price-high' ? 'default' : 'outline'}
            onClick={() => setSortBy('price-high')}
            className="gap-2"
          >
            <DollarSign className="w-4 h-4" />
            Highest Price
          </Button>
          <Button
            variant={sortBy === 'price-low' ? 'default' : 'outline'}
            onClick={() => setSortBy('price-low')}
            className="gap-2"
          >
            <DollarSign className="w-4 h-4" />
            Lowest Price
          </Button>
          <Button
            variant={sortBy === 'rating' ? 'default' : 'outline'}
            onClick={() => setSortBy('rating')}
            className="gap-2"
          >
            <Star className="w-4 h-4" />
            Top Rated
          </Button>
        </div>
      </div>

      {/* Products Grid */}
      <div className="container mx-auto px-4 pb-12">
        <div className="mb-4">
          <p className="text-slate-600 text-lg">
            Showing {filteredProducts.length} premium products
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="hover:shadow-xl transition-shadow duration-300 overflow-hidden">
              <div className="relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-48 object-cover"
                  onError={(e) => {
                    e.currentTarget.src = 'https://placehold.co/400x300/png'
                  }}
                />
                {product.prime && (
                  <Badge className="absolute top-2 right-2 bg-blue-600">
                    Prime
                  </Badge>
                )}
              </div>
              
              <CardHeader>
                <CardTitle className="text-lg line-clamp-2 h-14">
                  {product.name}
                </CardTitle>
                <CardDescription className="text-sm">
                  {product.category}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-slate-900">
                      ${product.price.toLocaleString()}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-slate-600">
                      {product.rating} ({product.reviews.toLocaleString()} reviews)
                    </span>
                  </div>
                  
                  <Button className="w-full" size="lg">
                    View on Amazon
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-slate-600">No products found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
