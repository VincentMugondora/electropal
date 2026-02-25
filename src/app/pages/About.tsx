import { Target, Users, Award, Zap } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function AboutPage() {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To provide high-quality, affordable electrical and electronic solutions that empower Zimbabwean homes and businesses.",
    },
    {
      icon: Users,
      title: "Customer Focus",
      description: "We prioritize customer satisfaction with expert advice, quality products, and reliable after-sales support.",
    },
    {
      icon: Award,
      title: "Quality Assurance",
      description: "All our products are sourced from trusted manufacturers and come with comprehensive warranties.",
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "We stay at the forefront of electrical technology, bringing the latest innovations to Zimbabwe.",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner */}
      <section className="bg-[#F2F2F2] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl text-[#0A0A0A] mb-6">About Electropal</h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Your trusted partner for electrical and electronic solutions in Zimbabwe
            </p>
          </div>
          <div className="rounded-lg overflow-hidden">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1678059466227-d19beeff7557?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXJlaG91c2UlMjBlbGVjdHJpY2FsJTIwZXF1aXBtZW50JTIwWmltYmFid2V8ZW58MXx8fHwxNzcxOTk4NzY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Electropal warehouse"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl text-[#0A0A0A] mb-8 text-center">Our Story</h2>
          <div className="space-y-6 text-gray-600">
            <p>
              Founded in 2015, Electropal began with a simple mission: to make high-quality
              electrical and electronic products accessible to everyone in Zimbabwe. Starting
              from a small shop in Harare, we've grown into one of the most trusted names in
              the industry.
            </p>
            <p>
              Over the years, we've built strong relationships with leading manufacturers
              worldwide, ensuring our customers have access to the latest technology at
              competitive prices. Our team of experienced professionals is dedicated to
              providing expert advice and exceptional service.
            </p>
            <p>
              Today, we serve thousands of customers across Zimbabwe, from individual
              homeowners to large businesses. Our commitment to quality, affordability, and
              customer satisfaction remains at the heart of everything we do.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-[#F2F2F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl text-[#0A0A0A] mb-12 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white border border-[#E5E5E5] rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 bg-[#0072CE] rounded-full flex items-center justify-center mb-4">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-semibold text-[#0A0A0A] mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#0072CE] mb-2">10+</div>
              <p className="text-gray-600">Years in Business</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#0072CE] mb-2">15K+</div>
              <p className="text-gray-600">Happy Customers</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#0072CE] mb-2">400+</div>
              <p className="text-gray-600">Products</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#0072CE] mb-2">24/7</div>
              <p className="text-gray-600">Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-[#0A0A0A] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-6">Why Choose Electropal?</h2>
          <p className="text-lg text-gray-300 mb-8">
            We're more than just an electronics store. We're your partner in powering
            Zimbabwe's future with reliable, affordable, and innovative electrical solutions.
          </p>
          <ul className="text-left space-y-4 max-w-2xl mx-auto">
            <li className="flex items-start">
              <span className="text-[#0072CE] mr-3 mt-1">✓</span>
              <span>Wide selection of products from trusted global brands</span>
            </li>
            <li className="flex items-start">
              <span className="text-[#0072CE] mr-3 mt-1">✓</span>
              <span>Competitive pricing and regular promotions</span>
            </li>
            <li className="flex items-start">
              <span className="text-[#0072CE] mr-3 mt-1">✓</span>
              <span>Expert technical support and advice</span>
            </li>
            <li className="flex items-start">
              <span className="text-[#0072CE] mr-3 mt-1">✓</span>
              <span>Fast delivery across Zimbabwe</span>
            </li>
            <li className="flex items-start">
              <span className="text-[#0072CE] mr-3 mt-1">✓</span>
              <span>Comprehensive warranties on all products</span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
