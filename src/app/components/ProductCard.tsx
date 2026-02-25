import { Link } from "react-router";
import { Star, ShoppingCart } from "lucide-react";
import { Product } from "../data/products";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group bg-white border border-[#E5E5E5] rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative bg-[#F2F2F2] aspect-square overflow-hidden">
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {product.isNew && (
            <Badge className="absolute top-2 left-2 bg-[#0072CE] text-white hover:bg-[#0072CE]">
              New
            </Badge>
          )}
          {product.originalPrice && (
            <Badge className="absolute top-2 right-2 bg-red-500 text-white hover:bg-red-500">
              Sale
            </Badge>
          )}
        </div>
      </Link>

      <div className="p-4">
        <Link to={`/product/${product.id}`}>
          <p className="text-sm text-gray-500 mb-1">{product.category}</p>
          <h3 className="font-semibold text-[#0A0A0A] mb-2 line-clamp-2 hover:text-[#0072CE] transition-colors">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-500 ml-2">({product.reviews})</span>
        </div>

        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="font-bold text-lg text-[#0A0A0A]">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through ml-2">
                ${product.originalPrice}
              </span>
            )}
          </div>
          {!product.inStock && (
            <span className="text-sm text-red-500">Out of Stock</span>
          )}
        </div>

        <Button
          className={`w-full bg-[#0072CE] hover:bg-[#005ba3] text-white transition-all ${
            isHovered ? "opacity-100" : "opacity-0 md:opacity-100"
          }`}
          disabled={!product.inStock}
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Add to Cart
        </Button>
      </div>
    </div>
  );
}
