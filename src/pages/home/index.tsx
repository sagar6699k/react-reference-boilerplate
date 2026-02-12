const HomePage = () => {
  return (
    <div className="space-y-20">
      {/* Hero */}
      <section className="text-center space-y-6 py-16">
        <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          Build Faster. Ship Smarter.
        </h1>
        <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-300 text-lg">
          A modern React + Tailwind starter with routing, layout system, and
          scalable architecture.
        </p>

        <div className="flex justify-center gap-4">
          <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg">
            Get Started
          </button>
          <button className="px-6 py-3 border border-gray-300 dark:border-gray-700 rounded-xl">
            Live Demo
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-6">
        {['Fast Setup', 'Reusable Layout', 'Production Ready'].map((item) => (
          <div
            key={item}
            className="p-6 rounded-2xl bg-white dark:bg-gray-900 shadow-md border border-gray-200 dark:border-gray-800"
          >
            <h3 className="text-xl font-semibold mb-2">{item}</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Carefully crafted structure used in real-world applications.
            </p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default HomePage;
