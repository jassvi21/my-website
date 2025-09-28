import React, { useState, useEffect } from 'react';
import { Button } from "/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "/components/ui/card";
import { Input } from "/components/ui/input";
import { Label } from "/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'tshirt' | 'digital';
  type: 'premade' | 'customizable';
  colors?: string[];
  sizes?: string[];
  customText?: boolean;
}

interface CartItem {
  product: Product;
  quantity: number;
  size?: string;
  color?: string;
  customText?: string;
}

const PrintOnDemandStore: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'tshirt' | 'digital'>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [customization, setCustomization] = useState({
    size: '',
    color: '',
    customText: ''
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Sample products data
  useEffect(() => {
    const sampleProducts: Product[] = [
      {
        id: '1',
        name: 'Vintage Retro Design',
        description: 'Classic vintage style t-shirt with retro graphics',
        price: 24.99,
        category: 'tshirt',
        type: 'premade',
        colors: ['black', 'white', 'navy', 'red'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL']
      },
      {
        id: '2',
        name: 'Minimalist Abstract',
        description: 'Clean minimalist design perfect for everyday wear',
        price: 22.99,
        category: 'tshirt',
        type: 'premade',
        colors: ['white', 'gray', 'heather'],
        sizes: ['S', 'M', 'L', 'XL']
      },
      {
        id: '3',
        name: 'Custom Text T-Shirt',
        description: 'Add your own text to create a personalized t-shirt',
        price: 19.99,
        category: 'tshirt',
        type: 'customizable',
        colors: ['black', 'white', 'blue'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        customText: true
      },
      {
        id: '4',
        name: 'Digital Art Pack - Nature',
        description: 'High-resolution nature-themed digital designs',
        price: 9.99,
        category: 'digital',
        type: 'premade'
      },
      {
        id: '5',
        name: 'Abstract Digital Collection',
        description: 'Set of 10 abstract digital designs for various uses',
        price: 14.99,
        category: 'digital',
        type: 'premade'
      },
      {
        id: '6',
        name: 'Custom Logo Design',
        description: 'Professional custom logo creation service',
        price: 49.99,
        category: 'digital',
        type: 'customizable'
      }
    ];
    setProducts(sampleProducts);
  }, []);

  const filteredProducts = products.filter(product => 
    selectedCategory === 'all' || product.category === selectedCategory
  );

  const addToCart = () => {
    if (!selectedProduct) return;

    const newItem: CartItem = {
      product: selectedProduct,
      quantity: 1,
      size: customization.size,
      color: customization.color,
      customText: customization.customText
    };

    setCart([...cart, newItem]);
    setSelectedProduct(null);
    setCustomization({ size: '', color: '', customText: '' });
  };

  const removeFromCart = (index: number) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
  };

  const updateQuantity = (index: number, quantity: number) => {
    const newCart = [...cart];
    if (quantity <= 0) {
      removeFromCart(index);
    } else {
      newCart[index].quantity = quantity;
      setCart(newCart);
    }
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const handleCheckout = () => {
    alert('Thank you for your order! This is a demo store.');
    setCart([]);
    setIsCheckoutOpen(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="bg-primary text-primary-foreground py-4 px-6 sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <img 
              src="https://placeholder-image-service.onrender.com/image/40x40?prompt=modern%20t-shirt%20store%20logo%20with%20minimalist%20design&id=26f64e8c-db04-499d-b7ff-365dfdc9674b" 
              alt="TeeDesign Studio logo featuring a stylized t-shirt icon with modern typography" 
              className="rounded-full"
            />
            <h1 className="text-2xl font-bold">TeeDesign Studio</h1>
          </div>
          
          <nav className="hidden md:flex space-x-6">
            <button onClick={() => setSelectedCategory('all')} className="hover:text-accent transition-colors">All Products</button>
            <button onClick={() => setSelectedCategory('tshirt')} className="hover:text-accent transition-colors">T-Shirts</button>
            <button onClick={() => setSelectedCategory('digital')} className="hover:text-accent transition-colors">Digital Designs</button>
          </nav>
          
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 hover:bg-primary-foreground hover:text-primary rounded transition-colors"
            >
              <span className="sr-only">Shopping cart</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 3H5L5.4 5M7 13H17L21 5H5.4M7 13L5.4 5M7 13L4.7 15.3C4.3 15.7 4.6 16.4 5.1 16.4H17M17 13V16.4M17 16.4C16.2 16.4 15.5 17.1 15.5 18C15.5 18.9 16.2 19.6 17 19.6C17.8 19.6 18.5 18.9 18.5 18C18.5 17.1 17.8 16.4 17 16.4ZM9 18C9 18.9 8.3 19.6 7.5 19.6C6.7 19.6 6 18.9 6 18C6 17.1 6.7 16.4 7.5 16.4C8.3 16.4 9 17.1 9 18Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground rounded-full text-xs w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-accent text-primary-foreground py-16 px-6">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Create Your Unique Style</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Premium print-on-demand t-shirts and digital designs. Express yourself with quality products and creative designs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-background text-foreground hover:bg-muted"
              onClick={() => setSelectedCategory('tshirt')}
            >
              Shop T-Shirts
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              onClick={() => setSelectedCategory('digital')}
            >
              Digital Designs
            </Button>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 px-6 bg-muted/30">
        <div className="container mx-auto">
          <div className="flex flex-wrap gap-2 justify-center">
            <Button 
              variant={selectedCategory === 'all' ? 'default' : 'outline'}
              onClick={() => setSelectedCategory('all')}
            >
              All Products
            </Button>
            <Button 
              variant={selectedCategory === 'tshirt' ? 'default' : 'outline'}
              onClick={() => setSelectedCategory('tshirt')}
            >
              T-Shirts
            </Button>
            <Button 
              variant={selectedCategory === 'digital' ? 'default' : 'outline'}
              onClick={() => setSelectedCategory('digital')}
            >
              Digital Designs
            </Button>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">Featured Products</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardHeader className="p-0">
                  <img 
                    src={`https://placeholder-image-service.onrender.com/image/400x300?prompt=${encodeURIComponent(`t-shirt design ${product.name} ${product.category === 'digital' ? 'digital graphic design' : 'printed on t-shirt'}`)}&id=26f64e8c-db04-499d-b7ff-365dfdc9674b`}
                    alt={`${product.name} ${product.category === 'tshirt' ? 't-shirt design' : 'digital design'} featuring ${product.description}`}
                    className="w-full h-64 object-cover"
                  />
                </CardHeader>
                <CardContent className="p-4">
                  <CardTitle className="text-xl mb-2">{product.name}</CardTitle>
                  <CardDescription className="mb-4">{product.description}</CardDescription>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold">${product.price.toFixed(2)}</span>
                    <span className={`px-2 py-1 rounded text-xs ${product.category === 'tshirt' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'}`}>
                      {product.category === 'tshirt' ? 'T-Shirt' : 'Digital'}
                    </span>
                  </div>
                </CardContent>
                <CardFooter className="p-4 pt-0">
                  <Button 
                    className="w-full" 
                    onClick={() => setSelectedProduct(product)}
                  >
                    {product.type === 'customizable' ? 'Customize' : 'Add to Cart'}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Product Customization Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Customize {selectedProduct.name}</CardTitle>
              <Button variant="ghost" onClick={() => setSelectedProduct(null)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <img 
                    src={`https://placeholder-image-service.onrender.com/image/400x400?prompt=${encodeURIComponent(`customizable ${selectedProduct.name} ${selectedProduct.category === 'tshirt' ? 'on a t-shirt mockup' : 'digital design preview'}`)}&id=26f64e8c-db04-499d-b7ff-365dfdc9674b`}
                    alt={`Preview of customizable ${selectedProduct.name} ${selectedProduct.category === 'tshirt' ? 't-shirt design' : 'digital artwork'}`}
                    className="w-full rounded-lg"
                  />
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">{selectedProduct.name}</h3>
                  <p>{selectedProduct.description}</p>
                  <p className="text-2xl font-bold">${selectedProduct.price.toFixed(2)}</p>
                  
                  {selectedProduct.category === 'tshirt' && (
                    <>
                      {selectedProduct.sizes && (
                        <div>
                          <Label htmlFor="size">Size</Label>
                          <Select onValueChange={(value) => setCustomization({...customization, size: value})}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select size" />
                            </SelectTrigger>
                            <SelectContent>
                              {selectedProduct.sizes.map(size => (
                                <SelectItem key={size} value={size}>{size}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      )}
                      
                      {selectedProduct.colors && (
                        <div>
                          <Label htmlFor="color">Color</Label>
                          <Select onValueChange={(value) => setCustomization({...customization, color: value})}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select color" />
                            </SelectTrigger>
                            <SelectContent>
                              {selectedProduct.colors.map(color => (
                                <SelectItem key={color} value={color}>{color.charAt(0).toUpperCase() + color.slice(1)}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      )}
                    </>
                  )}
                  
                  {selectedProduct.customText && (
                    <div>
                      <Label htmlFor="customText">Custom Text</Label>
                      <Textarea 
                        id="customText"
                        placeholder="Enter your custom text here"
                        value={customization.customText}
                        onChange={(e) => setCustomization({...customization, customText: e.target.value})}
                      />
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setSelectedProduct(null)}>Cancel</Button>
              <Button onClick={addToCart}>Add to Cart</Button>
            </CardFooter>
          </Card>
        </div>
      )}

      {/* Shopping Cart */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Shopping Cart ({totalItems} items)</CardTitle>
              <Button variant="ghost" onClick={() => setIsCartOpen(false)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Button>
            </CardHeader>
            <CardContent>
              {cart.length === 0 ? (
                <p className="text-center py-8">Your cart is empty</p>
              ) : (
                <div className="space-y-4">
                  {cart.map((item, index) => (
                    <div key={index} className="flex items-center space-x-4 border-b pb-4">
                      <img 
                        src={`https://placeholder-image-service.onrender.com/image/80x80?prompt=${encodeURIComponent(`shopping cart item ${item.product.name}`)}&id=26f64e8c-db04-499d-b7ff-365dfdc9674b`}
                        alt={`Shopping cart item: ${item.product.name}`}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold">{item.product.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {item.size && `Size: ${item.size} `}
                          {item.color && `Color: ${item.color} `}
                          {item.customText && `Text: ${item.customText}`}
                        </p>
                        <p className="font-bold">${item.product.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => updateQuantity(index, item.quantity - 1)}
                        >
                          -
                        </Button>
                        <span>{item.quantity}</span>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => updateQuantity(index, item.quantity + 1)}
                        >
                          +
                        </Button>
                        <Button 
                          size="sm" 
                          variant="destructive"
                          onClick={() => removeFromCart(index)}
                        >
                          Remove
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
            {cart.length > 0 && (
              <CardFooter className="flex flex-col space-y-4">
                <div className="flex justify-between items-center w-full">
                  <span className="text-xl font-bold">Total: ${totalPrice.toFixed(2)}</span>
                  <Button onClick={() => { setIsCartOpen(false); setIsCheckoutOpen(true); }}>
                    Proceed to Checkout
                  </Button>
                </div>
              </CardFooter>
            )}
          </Card>
        </div>
      )}

      {/* Checkout */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Checkout</CardTitle>
              <CardDescription>Complete your purchase</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="your@email.com" />
              </div>
              <div>
                <Label htmlFor="address">Shipping Address</Label>
                <Textarea id="address" placeholder="Enter your shipping address" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="cardNumber">Card Number</Label>
                  <Input id="cardNumber" placeholder="1234 5678 9012 3456" />
                </div>
                <div>
                  <Label htmlFor="expiry">Expiry Date</Label>
                  <Input id="expiry" placeholder="MM/YY" />
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold">Total: ${totalPrice.toFixed(2)}</span>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsCheckoutOpen(false)}>Cancel</Button>
              <Button onClick={handleCheckout}>Place Order</Button>
            </CardFooter>
          </Card>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-muted py-12 px-6">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">TeeDesign Studio</h3>
            <p className="text-muted-foreground">
              Your premium destination for custom t-shirts and digital designs. Quality prints and creative designs since 2024.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><button onClick={() => setSelectedCategory('all')} className="hover:text-foreground">All Products</button></li>
              <li><button onClick={() => setSelectedCategory('tshirt')} className="hover:text-foreground">T-Shirts</button></li>
              <li><button onClick={() => setSelectedCategory('digital')} className="hover:text-foreground">Digital Designs</button></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Info</h3>
            <address className="not-italic text-muted-foreground">
              <p>123 Design Street</p>
              <p>Creative City, CC 12345</p>
              <p>Email: info@teedesign.studio</p>
              <p>Phone: (555) 123-4567</p>
            </address>
          </div>
        </div>
        <div className="container mx-auto mt-8 pt-8 border-t border-border text-center text-muted-foreground">
          <p>&copy; 2024 TeeDesign Studio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default PrintOnDemandStore;
