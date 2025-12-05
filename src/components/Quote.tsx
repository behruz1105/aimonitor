import { Quote as QuoteIcon } from 'lucide-react';

export default function Quote() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-3xl p-12 md:p-16 border border-cyan-500/30 shadow-2xl">
          <div className="flex justify-center mb-8">
            <div className="p-4 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full shadow-lg">
              <QuoteIcon className="w-12 h-12 text-white" />
            </div>
          </div>

          <blockquote className="text-center">
            <p className="text-2xl md:text-3xl lg:text-4xl font-light text-gray-200 leading-relaxed mb-8">
              "Сегодня весь мир обсуждает, как искусственный интеллект влияет на будущее.
              <span className="block mt-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent font-semibold">
                Но вместо страха перед технологиями — мы должны научиться ими управлять.
              </span>
              "
            </p>

            <footer className="flex flex-col items-center">
              <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-cyan-500 to-transparent mb-4"></div>
              <cite className="not-italic">
                <span className="text-xl font-semibold text-cyan-400">M. Obidov</span>
              </cite>
            </footer>
          </blockquote>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-4 bg-gray-900/50 rounded-xl border border-gray-700">
              <div className="text-cyan-400 font-bold text-lg mb-1">Инновации</div>
              <div className="text-gray-400 text-sm">Передовые технологии</div>
            </div>
            <div className="p-4 bg-gray-900/50 rounded-xl border border-gray-700">
              <div className="text-cyan-400 font-bold text-lg mb-1">Контроль</div>
              <div className="text-gray-400 text-sm">Полная прозрачность</div>
            </div>
            <div className="p-4 bg-gray-900/50 rounded-xl border border-gray-700">
              <div className="text-cyan-400 font-bold text-lg mb-1">Будущее</div>
              <div className="text-gray-400 text-sm">Уже сегодня</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
