import { Brain, Clock, Bell, ArrowRight } from 'lucide-react';

export default function Solution() {
  const features = [
    {
      icon: Brain,
      title: 'AI Анализ',
      description: 'Нейросеть в реальном времени',
    },
    {
      icon: Clock,
      title: 'AI Таймер',
      description: 'Автоматический учёт времени',
    },
    {
      icon: Bell,
      title: 'Авто-оповещение',
      description: 'Мгновенные уведомления',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPjxwYXRoIGQ9Ik0gMTAwIDAgTCAwIDAgMCAxMDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzFmMjkzNyIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block mb-6 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-400 text-sm font-semibold">
              РЕШЕНИЕ
            </div>

            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
              AI-Наблюдение{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Нового Поколения
              </span>
            </h2>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3 text-gray-300">
                <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-lg">
                  AI анализирует видеопотоки в реальном времени
                </p>
              </div>
              <div className="flex items-start gap-3 text-gray-300">
                <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-lg">
                  Не пропускает важные события
                </p>
              </div>
              <div className="flex items-start gap-3 text-gray-300">
                <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-lg">
                  Работает без усталости и ошибок внимания
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700 hover:border-cyan-500/50 transition-all duration-300"
                >
                  <feature.icon className="w-8 h-8 text-cyan-400 mb-2" />
                  <div className="text-sm font-semibold text-white mb-1">
                    {feature.title}
                  </div>
                  <div className="text-xs text-gray-400">
                    {feature.description}
                  </div>
                </div>
              ))}
            </div>

            <button className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-lg shadow-2xl shadow-cyan-500/50 hover:shadow-cyan-500/70 transition-all duration-300 hover:scale-105 flex items-center gap-3">
              Подробнее о системе
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 blur-3xl"></div>
            <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-cyan-500/30 shadow-2xl">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-900/50 rounded-lg border border-gray-700">
                  <span className="text-gray-300">Статус системы</span>
                  <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    Активна
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-lg border border-cyan-500/30">
                    <div className="text-3xl font-bold text-cyan-400 mb-1">47</div>
                    <div className="text-sm text-gray-400">Камер онлайн</div>
                  </div>
                  <div className="p-4 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-lg border border-cyan-500/30">
                    <div className="text-3xl font-bold text-cyan-400 mb-1">0</div>
                    <div className="text-sm text-gray-400">Критических зон</div>
                  </div>
                </div>

                <div className="p-4 bg-gray-900/50 rounded-lg border border-gray-700">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-400">AI Обработка</span>
                    <span className="text-sm text-cyan-400 font-semibold">98%</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2">
                    <div className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full" style={{ width: '98%' }}></div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-3 bg-gray-900/50 rounded-lg">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-sm text-gray-300">Зона А - Оператор присутствует</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-900/50 rounded-lg">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-sm text-gray-300">Зона Б - Оператор присутствует</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-900/50 rounded-lg">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-sm text-gray-300">Зона В - Оператор присутствует</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
