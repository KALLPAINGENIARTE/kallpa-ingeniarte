
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gradient-to-br from-purple-200 via-pink-100 to-yellow-100">
      <h1 className="text-5xl font-bold text-purple-800 mb-6">KALLPA INGENIARTE</h1>
      <p className="text-lg text-gray-700 max-w-xl text-center">
        Consultoría y asesoría en tesis de música para pregrado y posgrado. 
        Creatividad, investigación y acompañamiento académico con pasión.
      </p>
      <a href="mailto:kallpa.ingeniarte.aqp@gmail.com" 
         className="mt-6 px-6 py-3 bg-purple-700 text-white rounded-xl shadow-lg hover:bg-purple-900 transition">
        Contáctanos
      </a>
    </main>
  );
}
