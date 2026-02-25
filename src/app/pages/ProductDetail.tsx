import { useParams, Link } from "react-router";
import { Star, ShoppingCart, ArrowLeft, Shield, Truck, RefreshCw } from "lucide-react";
import { products } from "../data/products";
import { Button } from "../components/ui/button";
import { ProductCard } from "../components/ProductCard";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-4">Product not found</h2>
          <Link to="/shop">
            <Button>Back to Shop</Button>
          </Link>
        </div>
      </div>
    );
  }

  const recommendedProducts = products.filter((p) => p.id !== id).slice(0, 4);

  const reviews = [
    {
      id: 1,
      author: "John M.",
      rating: 5,
      date: "2 weeks ago",
      comment: "Excellent product! Works perfectly and great value for money.",
    },
    {
      id: 2,
      author: "Sarah K.",
      rating: 4,
      date: "1 month ago",
      comment: "Good quality, delivered on time. Recommended!",
    },
    {
      id: 3,
      author: "David T.",
      rating: 5,
      date: "2 months ago",
      comment: "Outstanding service and product quality. Will buy again.",
    },
  ];

  return (
    <div className="min-h-screen bg-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          to="/shop"
          className="inline-flex items-center text-[#0072CE] hover:text-[#005ba3] mb-8"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Shop
        </Link>

        {/* Product Details */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Product Image */}
          <div className="bg-[#F2F2F2] rounded-lg p-8">
            <ImageWithFallback
              src={product.image}
              alt={product.name}
              className="w-full h-auto"
            />
          </div>

          {/* Product Info */}
          <div>
            <p className="text-sm text-gray-500 mb-2">{product.category}</p>
            <h1 className="text-3xl md:text-4xl text-[#0A0A0A] mb-4">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center mb-6">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="ml-2 text-gray-600">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center mb-6">
              <span className="text-4xl font-bold text-[#0A0A0A]">${product.price}</span>
              {product.originalPrice && (
                <span className="text-xl text-gray-400 line-through ml-4">
                  ${product.originalPrice}
                </span>
              )}
            </div>

            {/* Stock Status */}
            <div className="mb-6">
              {product.inStock ? (
                <span className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded">
                  In Stock
                </span>
              ) : (
                <span className="inline-block bg-red-100 text-red-800 px-4 py-2 rounded">
                  Out of Stock
                </span>
              )}
            </div>

            {/* Description */}
            <div className="mb-8">
              <h3 className="font-semibold text-[#0A0A0A] mb-2">Description</h3>
              <p className="text-gray-600">{product.description}</p>
            </div>

            {/* Add to Cart */}
            <Button
              className="w-full md:w-auto bg-[#0072CE] hover:bg-[#005ba3] text-white px-12 py-6 h-auto mb-8"
              disabled={!product.inStock}
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              Add to Cart
            </Button>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-6 border-t border-[#E5E5E5]">
              <div className="flex items-center space-x-3">
                <Shield className="w-6 h-6 text-[#0072CE]" />
                <div>
                  <p className="font-medium text-sm">Quality Guarantee</p>
                  <p className="text-xs text-gray-500">100% Authentic</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Truck className="w-6 h-6 text-[#0072CE]" />
                <div>
                  <p className="font-medium text-sm">Fast Delivery</p>
                  <p className="text-xs text-gray-500">Across Zimbabwe</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <RefreshCw className="w-6 h-6 text-[#0072CE]" />
                <div>
                  <p className="font-medium text-sm">Easy Returns</p>
                  <p className="text-xs text-gray-500">7 Day Policy</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Specifications */}
        <div className="mb-16">
          <h2 className="text-2xl text-[#0A0A0A] mb-6">Specifications</h2>
          <div className="bg-[#F2F2F2] rounded-lg p-6">
            <table className="w-full">
              <tbody>
                {product.specs.map((spec, index) => (
                  <tr key={index} className="border-b border-[#E5E5E5] last:border-0">
                    <td className="py-3 font-medium text-[#0A0A0A] w-1/3">{spec.label}</td>
                    <td className="py-3 text-gray-600">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Reviews */}
        <div className="mb-16">
          <h2 className="text-2xl text-[#0A0A0A] mb-6">Customer Reviews</h2>
          <div className="space-y-6">
            {reviews.map((review) => (
              <div key={review.id} className="border border-[#E5E5E5] rounded-lg p-6">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="font-semibold text-[#0A0A0A]">{review.author}</p>
                    <p className="text-sm text-gray-500">{review.date}</p>
                  </div>
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < review.rating
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended Products */}
        <div>
          <h2 className="text-2xl text-[#0A0A0A] mb-6">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recommendedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
