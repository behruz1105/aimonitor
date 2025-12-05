import { Thermometer, Clock, Timer, Plug } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Thermometer,
      title: 'Тепловизор / инфракрасный анализ',
      description: 'Обнаружение перегрева оборудования и аномальных температур',
    },
    {
      icon: Clock,
      title: 'Мониторинг времени выполнения задач',
      description: 'Автоматический учёт времени на каждую операцию',
    },
    {
      icon: Timer,
      title: 'Управление таймерами',
      description: 'Гибкая настройка временных интервалов для каждой зоны',
    },
    {
      icon: Plug,
      title: 'Интеграция с существующими системами',
      description: 'Совместимость с вашими текущими системами безопасности',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-6 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-400 text-sm font-semibold">
            ДОПОЛНИТЕЛЬНЫЕ ВОЗМОЖНОСТИ
          </div>

          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Дополнительные{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              AI-Возможности
            </span>
          </h2>
          <p className="text-xl text-gray-400">
            Расширенные функции для полного контроля
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm rounded-xl p-8 border border-gray-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/20"
            >
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="p-3 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-2xl p-6 border border-cyan-500/30 text-center">
            <div className="text-4xl font-bold text-cyan-400 mb-2">∞</div>
            <div className="text-gray-400">Количество камер</div>
          </div>

          <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-2xl p-6 border border-cyan-500/30 text-center">
            <div className="text-4xl font-bold text-cyan-400 mb-2">API</div>
            <div className="text-gray-400">Полная интеграция</div>
          </div>

          <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-2xl p-6 border border-cyan-500/30 text-center">
            <div className="text-4xl font-bold text-cyan-400 mb-2">24/7</div>
            <div className="text-gray-400">Техподдержка</div>
          </div>
        </div>
      </div>
    </section>
  );
}
