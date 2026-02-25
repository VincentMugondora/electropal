import { Link } from "react-router";
import { useState } from "react";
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
  ChevronLeft,
  ChevronRight,
  ArrowDown,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { ProductCard } from "../components/ProductCard";
import { products } from "../data/products";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function HomePage() {
  const heroSlides = [
    {
      src: "https://images.unsplash.com/photo-1741666998073-7df07563d4d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dlciUyMGV4dGVuc2lvbiUyMGNhYmxlJTIwd2hpdGUlMjBiYWNrZ3JvdW5kfGVufDF8fHx8MTc3MTk5ODYzOXww&ixlib=rb-4.1.0&q=80&w=1600&utm_source=figma&utm_medium=referral",
      alt: "Power extension cable setup",
    },
    {
      src: "https://images.unsplash.com/photo-1624272673361-335d488ef9f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxVU0IlMjBjaGFyZ2VyJTIwd2hpdGUlMjBiYWNrZ3JvdW5kJTIwcHJvZHVjdHxlbnwxfHx8fDE3NzE5OTg2Mzd8MA&ixlib=rb-4.1.0&q=80&w=1600&utm_source=figma&utm_medium=referral",
      alt: "Charging cable and adapter setup",
    },
    {
      src: "https://images.unsplash.com/photo-1715433807693-138d921ef529?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBhbmVsJTIwaW52ZXJ0ZXIlMjB3aGl0ZSUyMGJhY2tncm91bmR8ZW58MXx8fHwxNzcxOTk4NjM2fDA&ixlib=rb-4.1.0&q=80&w=1600&utm_source=figma&utm_medium=referral",
      alt: "Electrical wiring and power system hardware",
    },
  ];
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const activeHeroImage = heroSlides[activeHeroSlide];

  const handlePrevHeroSlide = () => {
    setActiveHeroSlide((current) =>
      current === 0 ? heroSlides.length - 1 : current - 1,
    );
  };

  const handleNextHeroSlide = () => {
    setActiveHeroSlide((current) =>
      current === heroSlides.length - 1 ? 0 : current + 1,
    );
  };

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
      <section className="bg-white pt-0 pb-6 md:pt-0 md:pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden bg-white shadow-[0_24px_45px_-38px_rgba(21,41,35,0.55)]">
            <div className="relative hidden min-h-[420px] md:block">
              <div className="absolute right-0 top-0 h-full w-[84%] bg-white">
                <ImageWithFallback
                  src={activeHeroImage.src}
                  alt={activeHeroImage.alt}
                  className="h-full w-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="absolute left-0 top-1/2 z-10 w-[34%] max-w-[390px] -translate-y-1/2 bg-white/95 px-7 py-8 lg:w-[31%] lg:px-8 lg:py-10">
                <div
                  className="mb-5 grid w-fit grid-cols-6 gap-1"
                  aria-hidden="true"
                >
                  {Array.from({ length: 24 }).map((_, index) => (
                    <span
                      key={index}
                      className="h-1.5 w-1.5 rounded-full bg-[#1f2e2d]/80"
                    />
                  ))}
                </div>
                <h1 className="mb-4 text-3xl leading-[1.05] text-[#173c39] lg:text-[2.3rem]">
                  Graphic Studio Hardware &amp; Software
                </h1>
                <p className="max-w-sm text-sm leading-6 text-[#4f5d5a]">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  diam nonummy nibh euismod tincidunt.
                </p>
              </div>

              <div className="absolute right-5 top-1/2 z-20 flex -translate-y-1/2 flex-col gap-2">
                <button
                  type="button"
                  className="grid h-9 w-9 place-items-center bg-white/85 text-[#1f2e2d] transition-colors hover:bg-white"
                  aria-label="Previous slide"
                  onClick={handlePrevHeroSlide}
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  className="grid h-9 w-9 place-items-center bg-white/85 text-[#1f2e2d] transition-colors hover:bg-white"
                  aria-label="Next slide"
                  onClick={handleNextHeroSlide}
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                className="absolute bottom-5 right-5 z-20 grid h-10 w-10 place-items-center bg-white/90 text-[#1f2e2d] transition-colors hover:bg-white"
                aria-label="Scroll down"
              >
                <ArrowDown className="h-4 w-4" />
              </button>
            </div>

            <div className="md:hidden">
              <ImageWithFallback
                src={activeHeroImage.src}
                alt={activeHeroImage.alt}
                className="h-56 w-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="bg-white px-6 py-8">
                <div
                  className="mb-6 grid w-fit grid-cols-6 gap-1"
                  aria-hidden="true"
                >
                  {Array.from({ length: 24 }).map((_, index) => (
                    <span
                      key={index}
                      className="h-1.5 w-1.5 rounded-full bg-[#1f2e2d]/80"
                    />
                  ))}
                </div>
                <h1 className="mb-4 text-3xl leading-tight text-[#173c39]">
                  Graphic Studio Hardware &amp; Software
                </h1>
                <p className="text-sm leading-6 text-[#4f5d5a]">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  diam nonummy nibh euismod tincidunt.
                </p>
                <div className="mt-6 flex items-center gap-2">
                  <button
                    type="button"
                    className="grid h-9 w-9 place-items-center border border-[#d2d9d6] text-[#1f2e2d]"
                    aria-label="Previous slide"
                    onClick={handlePrevHeroSlide}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    className="grid h-9 w-9 place-items-center border border-[#d2d9d6] text-[#1f2e2d]"
                    aria-label="Next slide"
                    onClick={handleNextHeroSlide}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    className="ml-auto grid h-9 w-9 place-items-center border border-[#d2d9d6] text-[#1f2e2d]"
                    aria-label="Scroll down"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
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
