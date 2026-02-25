import { Link } from "react-router";
import {
  Zap,
  Lightbulb,
  Home,
  Cable,
  Truck,
  DollarSign,
  Headphones,
  ShieldCheck,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { ProductCard } from "../components/ProductCard";
import { products } from "../data/products";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function HomePage() {
  const heroImage =
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1400&q=80";

  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);

  const categories = [
    { name: "Solar & Power", icon: Zap, path: "/shop" },
    { name: "Lighting", icon: Lightbulb, path: "/shop" },
    { name: "Home Appliances", icon: Home, path: "/shop" },
    { name: "Accessories", icon: Cable, path: "/shop" },
  ];

  const trustFeatures = [
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "Quick delivery across Harare and Zimbabwe",
    },
    {
      icon: DollarSign,
      title: "Affordable Prices",
      description: "Competitive pricing on all products",
    },
    {
      icon: Headphones,
      title: "Expert Support",
      description: "Professional customer service team",
    },
    {
      icon: ShieldCheck,
      title: "Quality Guarantee",
      description: "100% authentic products with warranty",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#ececec] py-5 md:py-7">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-[26px] bg-[#f2f0ee] p-4 md:p-6">
            <div className="relative overflow-hidden rounded-[20px] bg-[#ddcfc2]">
              <div
                className="pointer-events-none absolute -right-28 -top-24 h-[520px] w-[520px] rounded-full border-[62px] border-[#e9dbcd]/65"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-20 bottom-[-180px] h-[500px] w-[500px] rounded-full border-[56px] border-[#eadfd3]/55"
                aria-hidden="true"
              />

              <div className="grid min-h-[480px] md:grid-cols-[1.05fr_0.95fr]">
                <div className="relative z-10 flex items-center px-6 py-9 md:px-10 lg:px-14">
                  <div className="max-w-[560px]">
                    <h1 className="mb-6 text-4xl leading-[1.08] text-[#4f4d4b] md:text-6xl">
                      Care where science and empathy walk side by side
                    </h1>
                    <p className="mb-8 text-lg leading-8 text-[#6b6560]">
                      We help homes and businesses with safe, modern electrical
                      solutions backed by technical rigor and human support.
                    </p>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-3 rounded-full bg-[#ca7545] px-3 py-2 text-base text-white transition-colors hover:bg-[#b9683e] md:px-6 md:py-3"
                    >
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#ca7545]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                      Book a consultation
                    </Link>
                  </div>
                </div>

                <div className="relative min-h-[360px]">
                  <ImageWithFallback
                    src={heroImage}
                    alt="Professional consultant portrait"
                    className="h-full w-full object-cover object-center md:object-right"
                    referrerPolicy="no-referrer"
                  />
                  <div
                    className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#ddcfc2] to-transparent"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl text-[#0A0A0A] mb-4">Shop by Category</h2>
            <p className="text-gray-600">Find the perfect products for your needs</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <Link
                key={index}
                to={category.path}
                className="bg-white border border-[#E5E5E5] rounded-lg p-8 hover:shadow-lg hover:border-[#0072CE] transition-all group"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-[#F2F2F2] rounded-full flex items-center justify-center mb-4 group-hover:bg-[#0072CE] transition-colors">
                    <category.icon className="w-8 h-8 text-[#0A0A0A] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-semibold text-[#0A0A0A] group-hover:text-[#0072CE] transition-colors">
                    {category.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16 md:py-24 bg-[#F2F2F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl text-[#0A0A0A] mb-4">New Arrivals</h2>
            <p className="text-gray-600">Check out our latest products</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/shop">
              <Button variant="outline" className="border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white px-8">
                View All Products
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {trustFeatures.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-[#0072CE] rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-semibold text-[#0A0A0A] mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
