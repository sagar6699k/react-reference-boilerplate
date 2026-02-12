const ContactPage = () => {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="p-8 rounded-2xl bg-white dark:bg-gray-900 shadow-xl border border-gray-200 dark:border-gray-800 space-y-6">
        <h2 className="text-3xl font-bold text-center">Get in touch</h2>

        <div className="grid md:grid-cols-2 gap-4">
          <input
            placeholder="First Name"
            className="p-3 rounded-lg border dark:bg-gray-800"
          />
          <input
            placeholder="Last Name"
            className="p-3 rounded-lg border dark:bg-gray-800"
          />
        </div>

        <input
          placeholder="Email"
          className="w-full p-3 rounded-lg border dark:bg-gray-800"
        />

        <textarea
          rows={4}
          placeholder="Your message..."
          className="w-full p-3 rounded-lg border dark:bg-gray-800"
        />

        <button className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium">
          Send Message
        </button>
      </div>
    </div>
  );
};

export default ContactPage;
