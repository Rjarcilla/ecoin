export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-zinc-50 to-zinc-200 flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 text-center border border-zinc-100">
        
        <h1 className="text-4xl font-extrabold mb-3 tracking-tight">
          Ecoin Game
        </h1>

        <p className="text-zinc-600 mb-8 text-base leading-relaxed">
          Stack ecoins, track your balance, and flex your digital wallet.
        </p>

        <div className="flex flex-col gap-4 mt-6">
          <a
            href="/login"
            className="bg-black hover:bg-zinc-800 transition text-white p-3 rounded-xl text-lg font-semibold shadow"
          >
            Login
          </a>

          <a
            href="/register"
            className="border border-black hover:bg-zinc-100 transition p-3 rounded-xl text-lg font-semibold"
          >
            Create Account
          </a>
        </div>
      </div>
    </main>
  );
}
