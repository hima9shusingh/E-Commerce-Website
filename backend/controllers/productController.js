const Product = require('../models/Product');
const Review = require('../models/Review');

// @desc    Fetch all products with filtering, search, pagination
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res, next) => {
  try {
    const pageSize = Number(req.query.limit) || 12;
    const page = Number(req.query.page) || 1;
    
    // Search keyword
    const keyword = req.query.search
      ? {
          name: {
            $regex: req.query.search,
            $options: 'i',
          },
        }
      : {};

    // Category filter
    const categoryFilter = req.query.category && req.query.category !== 'All' 
      ? { category: req.query.category } 
      : {};

    // Combine filters
    const filter = { ...keyword, ...categoryFilter };

    const count = await Product.countDocuments(filter);
    
    // Sort logic
    let sortObj = {};
    if (req.query.sort === 'price_asc') sortObj = { price: 1 };
    else if (req.query.sort === 'price_desc') sortObj = { price: -1 };
    else if (req.query.sort === 'rating') sortObj = { rating: -1 };
    else sortObj = { createdAt: -1 };

    const products = await Product.find(filter)
      .sort(sortObj)
      .limit(pageSize)
      .skip(pageSize * (page - 1));

    res.json({ products, page, pages: Math.ceil(count / pageSize), count });
  } catch (error) {
    next(error);
  }
};

// @desc    Fetch single product with reviews
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      const reviews = await Review.find({ product: req.params.id }).populate('user', 'name');
      res.json({ ...product._doc, reviews });
    } else {
      res.status(404);
      throw new Error('Product not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res, next) => {
  try {
    const { name, description, price, comparePrice, category, stock, images } = req.body;

    const product = new Product({
      name,
      description,
      price,
      comparePrice,
      category,
      stock,
      images: images || [],
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res, next) => {
  try {
    const { name, description, price, comparePrice, category, stock, images, isActive } = req.body;

    const product = await Product.findById(req.params.id);

    if (product) {
      product.name = name || product.name;
      product.description = description || product.description;
      product.price = price !== undefined ? price : product.price;
      product.comparePrice = comparePrice !== undefined ? comparePrice : product.comparePrice;
      product.category = category || product.category;
      product.stock = stock !== undefined ? stock : product.stock;
      product.images = images || product.images;
      product.isActive = isActive !== undefined ? isActive : product.isActive;

      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404);
      throw new Error('Product not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      await Product.deleteOne({ _id: product._id });
      // Delete associated reviews
      await Review.deleteMany({ product: product._id });
      res.json({ message: 'Product removed' });
    } else {
      res.status(404);
      throw new Error('Product not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Create new review
// @route   POST /api/products/:id/reviews
// @access  Private
const createProductReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;

    const product = await Product.findById(req.params.id);

    if (product) {
      const alreadyReviewed = await Review.findOne({
        product: req.params.id,
        user: req.user._id,
      });

      if (alreadyReviewed) {
        res.status(400);
        throw new Error('Product already reviewed');
      }

      await Review.create({
        rating: Number(rating),
        comment,
        product: req.params.id,
        user: req.user._id,
      });

      // Update product rating
      const reviews = await Review.find({ product: req.params.id });
      product.numReviews = reviews.length;
      product.rating = reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length;

      await product.save();
      res.status(201).json({ message: 'Review added' });
    } else {
      res.status(404);
      throw new Error('Product not found');
    }
  } catch (error) {
    // Handle unique constraint error specifically if needed
    if (error.code === 11000) {
      res.status(400);
      next(new Error('Product already reviewed'));
    } else {
      next(error);
    }
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  createProductReview
};
