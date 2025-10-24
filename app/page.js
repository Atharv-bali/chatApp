// pages/index.js
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-900 text-white">
      {/* Hero Section */}
      <section className="flex-1 flex flex-col-reverse md:flex-row items-center justify-center max-w-6xl mx-auto px-6 py-12">

        {/* Text */}
        <div className="md:w-1/2 space-y-6 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">Chat Smarter, Visualize Better</h2>
          <p className="text-gray-300 text-lg md:text-xl">
            PieChat lets you chat with friends, family, and colleagues, while tracking your activity with interactive pie charts.
          </p>
          <button className="bg-blue-500 text-white font-semibold px-6 py-3 rounded-lg shadow-lg hover:shadow-xl hover:bg-blue-600 transition">
            Get Started
          </button>
        </div>

        {/* Illustration / Placeholder */}
        <div className="md:w-1/2 flex justify-center mb-10 md:mb-0">
          <div className="w-64 h-64 bg-gray-800 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
            Pie Chart Preview
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-gray-800 text-gray-200 py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10 text-center">
          <div className="p-6 rounded-lg shadow-lg hover:shadow-xl transition bg-gray-700">
            <h3 className="text-xl font-bold mb-2 text-white">Real-time Chat</h3>
            <p>Send and receive messages instantly with a smooth interface.</p>
          </div>
          <div className="p-6 rounded-lg shadow-lg hover:shadow-xl transition bg-gray-700">
            <h3 className="text-xl font-bold mb-2 text-white">Activity Analytics</h3>
            <p>Visualize your chatting activity using interactive pie charts.</p>
          </div>
          <div className="p-6 rounded-lg shadow-lg hover:shadow-xl transition bg-gray-700">
            <h3 className="text-xl font-bold mb-2 text-white">Simple & Clean UI</h3>
            <p>Easy-to-use interface designed for a distraction-free experience.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center">
        © 2025 PieChat. All rights reserved.
      </footer>
    </div>
  );
}


export const metadata = {
  title: 'Home-Piechart',
  description: 'Helps you to connect to people',
}
