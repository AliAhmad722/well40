export default function MobilePointsPage() {
  const points: string[] = [
    "📱 Excessive screen time causes eye strain.",
    "😴 Using phones late night disturbs sleep cycle.",
    "🧠 Overuse can reduce concentration power.",
    "👥 Too much phone use reduces face-to-face interaction.",
    "💤 Addiction leads to laziness and less productivity.",
    "🎧 High volume with earphones can damage hearing.",
    "📶 Constant exposure to signals may affect health.",
    "🚗 Phone use while driving is highly dangerous.",
    "🤯 Social media overuse causes stress and anxiety.",
    "💸 Expensive phones increase financial pressure.",
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 p-6">
      {/* Heading */}
      <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-8">
        📱 Mobile Side Effects (10 Points)
      </h1>

      {/* List */}
      <div className="max-w-xl mx-auto space-y-4">
        {points.map((point, i) => (
          <div
            key={i}
            className="bg-white shadow-md rounded-lg p-4 flex items-start space-x-3 hover:shadow-lg transition"
          >
            <span className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-600 text-white font-bold">
              {i + 1}
            </span>
            <p className="text-gray-700 text-base">{point}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer className="text-center mt-10 text-gray-500 text-sm">
        © {new Date().getFullYear()} Mobile Awareness Page
      </footer>
    </main>
  );
}
