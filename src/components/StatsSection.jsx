
const StatsSection = () => {
  return (
    <section className="max-w-7xl mx-auto py-16 px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white p-8 rounded-xl shadow">
                <h3 className="text-4xl font-bold text-blue-600">6+</h3>
                <p className="mt-2 text-gray-600">Optimized Images</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow">
                <h3 className="text-4xl font-bold text-green-600">100%</h3>
                <p className="mt-2 text-gray-600">Responsive Design</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow">
          <h3 className="text-4xl font-bold text-purple-600">Next.js</h3>
          <p className="mt-2 text-gray-600">Image Optimization</p>
        </div>
        </div>
    </section>
  )
}

export default StatsSection