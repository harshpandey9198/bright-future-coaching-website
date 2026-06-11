function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-5">
        <h2 className="text-2xl font-bold">Bright Future</h2>

        <button className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700">
          Contact Now
        </button>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-24 px-6">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Best Coaching Institute For Your Bright Career
        </h1>

        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          Expert Teachers, Test Series, Personal Mentorship and Guaranteed
          Preparation for JEE, NEET and Foundation Courses.
        </p>

        <div className="mt-8 space-x-4">
          <button className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700">
            Join Now
          </button>

          <button className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-slate-900">
            View Courses
          </button>
        </div>
      </section>

      {/* Courses Section */}
      <section className="bg-white text-slate-900 py-20 px-10">
        <h2 className="text-4xl font-bold text-center mb-12">Our Courses</h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 shadow-lg rounded-xl">
            <h3 className="text-2xl font-bold mb-3">JEE Preparation</h3>
            <p>Complete coaching for Physics, Chemistry and Mathematics.</p>
          </div>

          <div className="p-6 shadow-lg rounded-xl">
            <h3 className="text-2xl font-bold mb-3">NEET Preparation</h3>
            <p>Expert guidance for Biology, Physics and Chemistry.</p>
          </div>

          <div className="p-6 shadow-lg rounded-xl">
            <h3 className="text-2xl font-bold mb-3">Foundation Course</h3>
            <p>Strong preparation for Class 9th and 10th students.</p>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="bg-slate-100 text-slate-900 py-20 px-10">
        <h2 className="text-4xl font-bold text-center mb-12">Our Results</h2>

        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h3 className="text-5xl font-bold text-blue-600">500+</h3>
            <p className="mt-3 text-lg">Students Selected</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h3 className="text-5xl font-bold text-blue-600">95%</h3>
            <p className="mt-3 text-lg">Success Rate</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h3 className="text-5xl font-bold text-blue-600">15+</h3>
            <p className="mt-3 text-lg">Years Experience</p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-white text-slate-900 py-20 px-10">
        <h2 className="text-4xl font-bold text-center mb-12">
          Student Testimonials
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 shadow-lg rounded-xl">
            <p>
              "Best coaching institute. Teachers are very supportive and test
              series helped me crack NEET."
            </p>
            <h4 className="font-bold mt-4">Rahul Sharma</h4>
          </div>

          <div className="p-6 shadow-lg rounded-xl">
            <p>
              "Excellent study material and personal mentorship. Highly
              recommended."
            </p>
            <h4 className="font-bold mt-4">Priya Verma</h4>
          </div>

          <div className="p-6 shadow-lg rounded-xl">
            <p>"The faculty and doubt sessions were amazing."</p>
            <h4 className="font-bold mt-4">Aman Singh</h4>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-slate-900 text-white py-20 px-10 text-center">
        <h2 className="text-4xl font-bold mb-6">Contact Us</h2>
        <p className="text-gray-300 mb-6">
          Start your preparation today with Bright Future Coaching Institute.
        </p>

        <p className="mb-2">📞 +91 9876543210</p>
        <p className="mb-6">📍 Lucknow, Uttar Pradesh</p>

        <button className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700">
          Book Free Demo Class
        </button>
      </section>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 text-white px-5 py-3 rounded-full shadow-lg hover:bg-green-600"
      >
        WhatsApp
      </a>

      {/* Footer */}
      <footer className="bg-black text-gray-400 text-center py-5">
        © 2026 Bright Future Coaching Institute. All Rights Reserved.
      </footer>
    </div>
  );
}

export default App;