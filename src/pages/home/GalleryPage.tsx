const GalleryPage = () => {
  return (
    <div className="space-y-8">
      <h2 className="text-4xl font-bold text-center">Gallery</h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="group relative overflow-hidden rounded-2xl shadow-lg"
          >
            <div className="h-48 bg-gradient-to-br from-indigo-400 to-purple-500 group-hover:scale-110 transition-transform" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default GalleryPage;
