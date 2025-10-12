import React from "react";

const About = () => {
  return (
    <div className="container mx-auto px-6 py-12 scroll-mt-20" id="About">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Image Section */}
        <div>
          <img
            src="/men-fashion/About.jpg"
            alt="About MyShop"
            className="rounded-xl shadow-lg w-full object-cover"
          />
        </div>

        {/* Text Section */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-6">About Us</h2>

          <p className="text-gray-600 leading-7 mb-4">
            At <span className="font-semibold">MyShop</span>, we believe fashion
            is more than just clothing – it’s a way to express yourself, your
            confidence, and your personality. Our journey started with a simple
            goal: to make stylish, high-quality fashion accessible to everyone,
            without compromising on comfort or affordability.
          </p>

          <p className="text-gray-600 leading-7 mb-4">
            We carefully select our products to match the latest trends while
            ensuring timeless designs that fit every lifestyle. From casual wear
            to statement pieces, every item in our collection is chosen with
            attention to detail, durability, and style.
          </p>

          <p className="text-gray-600 leading-7 mb-4">
            What makes us different is our passion for customer satisfaction.
            We’re not just here to sell clothes – we’re here to build lasting
            relationships. That’s why we offer secure shopping, reliable
            delivery, and a dedicated support team to assist you at every step.
          </p>

          <p className="text-gray-600 leading-7">
            Our vision is to inspire confidence and creativity through fashion.
            Whether you’re dressing for work, leisure, or a special occasion,{" "}
            <span className="font-semibold">MyShop</span> is here to help you
            look good and feel even better.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
