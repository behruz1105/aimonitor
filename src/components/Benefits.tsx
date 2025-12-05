import { Shield, TrendingUp, FileCheck, Wrench } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      icon: Shield,
      title: 'Усиление дисциплины',
      description: 'Персонал знает, что ведется интеллектуальный контроль',
      gradient: 'from-cyan-500 to-blue-500',
    },
    {
      icon: TrendingUp,
      title: 'Рост качества техосмотра',
      description: 'Сохраняются данные о сотруднике, ID, должности',
      gradient: 'from-blue-500 to-indigo-500',
    },
    {
      icon: FileCheck,
      title: 'Прозрачная ответственность',
      description: 'Цифровой след каждого сотрудника',
      gradient: 'from-indigo-500 to-purple-500',
    },
    {
      icon: Wrench,
      title: 'Предотвращение повреждений оборудования',
      description: 'Своевременное обнаружение проблем до аварии',
      gradient: 'from-purple-500 to-pink-500',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 to-gray-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-6 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-400 text-sm font-semibold">
            ПРЕИМУЩЕСТВА
          </div>

          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Преимущества{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Системы
            </span>
          </h2>
          <p className="text-xl text-gray-400">
            Реальные результаты для вашего производства
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/20 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-cyan-500/0 group-hover:from-cyan-500/5 group-hover:to-blue-500/5 transition-all duration-300"></div>

              <div className="relative flex items-start gap-6">
                <div className={`flex-shrink-0 p-4 bg-gradient-to-br ${benefit.gradient} rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>

                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-400 text-lg leading-relaxed">
                    {benefit.description}
                  </p>

                  <div className="mt-4 flex items-center gap-2 text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-sm font-semibold">Подробнее</span>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-2xl p-8 border border-cyan-500/30">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-cyan-400 mb-2">+45%</div>
              <div className="text-gray-400">Рост дисциплины</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-cyan-400 mb-2">-70%</div>
              <div className="text-gray-400">Снижение аварий</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-cyan-400 mb-2">100%</div>
              <div className="text-gray-400">Прозрачность</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
