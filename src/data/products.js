export class ProductModel {
  constructor(id, name, category, price, image, rating) {
    this.id = id;
    this.name = name;
    this.category = category;
    this.price = price;
    this.image = image;
    this.rating = rating;
  }
}

export const productsData = [
  new ProductModel(
    1,
    "Pastel Pink Hoodie",
    "Autumn Collection",
    1499,
    "https://images.unsplash.com/photo-1516195851888-6f1a981a862e?q=80&w=705&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    4.8
  ),
  new ProductModel(
    2,
    "Minimalist Watch",
    "Accessories",
    2999,
    "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&auto=format&fit=crop&q=60",
    4.9
  ),
  new ProductModel(
    3,
    "Ceramic Vase Set",
    "Home Decor",
    999,
    "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=800&auto=format&fit=crop&q=60",
    4.7
  ),
  new ProductModel(
    4,
    "Leather Crossbody",
    "Bags",
    2499,
    "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&auto=format&fit=crop&q=60",
    4.6
  ),
  new ProductModel(
    5,
    "Silk Scarf",
    "Accessories",
    999,
    "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&auto=format&fit=crop&q=60",
    4.5
  ),
  new ProductModel(
    6,
    "Classic Sneakers",
    "Footwear",
    1999,
    "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&auto=format&fit=crop&q=60",
    4.8
  ),
  new ProductModel(
    7,
    "Vintage Sunglasses",
    "Summer",
    1299,
    "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&auto=format&fit=crop&q=60",
    4.4
  ),
  new ProductModel(
    8,
    "Cozy Knit Sweater",
    "Winter",
    1799,
    "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&auto=format&fit=crop&q=60",
    4.9
  ),
];
