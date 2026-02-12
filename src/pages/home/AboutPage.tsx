const AboutPage = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-10">
      <div className="space-y-4 text-center">
        <h2 className="text-4xl font-bold">About Our Platform</h2>
        <p className="text-gray-600 dark:text-gray-300">
          We help developers structure scalable React applications with
          maintainability and speed.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {['Mission', 'Vision', 'Values'].map((item) => (
          <div
            key={item}
            className="p-6 rounded-xl bg-white dark:bg-gray-900 shadow border border-gray-200 dark:border-gray-800"
          >
            <h3 className="font-semibold text-lg mb-2">{item}</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Deliver high quality user experiences with modern tools.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutPage;
