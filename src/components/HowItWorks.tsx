import { Video, Timer, Bell } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: Video,
      number: '01',
      title: 'AI определяет наличие сотрудника в зоне',
      description: 'Камеры фиксируют, есть ли оператор в рабочей зоне.',
      color: 'from-cyan-500 to-blue-500',
    },
    {
      icon: Timer,
      number: '02',
      title: "Отсутствие 40 минут → 'Незакрытая зона'",
      description: 'Таймер автоматически запускается.',
      color: 'from-blue-500 to-indigo-500',
    },
    {
      icon: Bell,
      number: '03',
      title: 'Мгновенное уведомление диспетчеру',
      description: 'Визуальное и аудио-оповещение о риске.',
      color: 'from-indigo-500 to-purple-500',
    },
  ];

  return (
    <section className="py-20 bg-gray-900 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-6 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-400 text-sm font-semibold">
            ПРОЦЕСС РАБОТЫ
          </div>

          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Как Работает{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Система
            </span>
          </h2>
          <p className="text-xl text-gray-400">
            Три простых шага к полному контролю
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 -translate-y-1/2"></div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 hover:border-cyan-500/50 transition-all duration-300 group hover:shadow-2xl hover:shadow-cyan-500/20">
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 lg:left-8 lg:translate-x-0">
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg font-bold text-white text-lg`}>
                      {step.number}
                    </div>
                  </div>

                  <div className="mt-8">
                    <div className={`inline-flex p-4 bg-gradient-to-br ${step.color} rounded-xl mb-6 shadow-lg`}>
                      <step.icon className="w-8 h-8 text-white" />
                    </div>

                    <h3 className="text-xl font-bold text-white mb-4 leading-tight">
                      {step.title}
                    </h3>

                    <p className="text-gray-400 leading-relaxed">
                      {step.description}
                    </p>

                    <div className="mt-6 h-1 w-0 group-hover:w-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-500"></div>
                  </div>
                </div>

                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-6 -translate-y-1/2 z-10">
                    <div className="w-12 h-12 rounded-full bg-gray-900 border-2 border-cyan-500 flex items-center justify-center">
                      <svg className="w-6 h-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-8 border border-cyan-500/30 shadow-2xl">
            <p className="text-2xl text-gray-300 mb-2">
              Среднее время реакции системы
            </p>
            <div className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              &lt; 2 секунды
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
