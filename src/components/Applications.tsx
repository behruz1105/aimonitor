import { Factory, ShieldCheck, Settings, GraduationCap } from 'lucide-react';

export default function Applications() {
  const applications = [
    {
      icon: Factory,
      title: 'Производственные цеха',
      description: 'Контроль за соблюдением технологических процессов и присутствием персонала',
      features: ['Мониторинг рабочих зон', 'Контроль оборудования', 'Учёт рабочего времени'],
      color: 'from-cyan-500 to-blue-500',
    },
    {
      icon: ShieldCheck,
      title: 'Охрана и контроль доступа (face-control)',
      description: 'Интеллектуальная система распознавания лиц и управления доступом',
      features: ['Распознавание лиц', 'Контроль доступа', 'Журнал посещений'],
      color: 'from-blue-500 to-indigo-500',
    },
    {
      icon: Settings,
      title: 'Технический мониторинг оборудования',
      description: 'AI-анализ состояния оборудования и предотвращение поломок',
      features: ['Тепловой контроль', 'Вибрационный анализ', 'Предиктивное обслуживание'],
      color: 'from-indigo-500 to-purple-500',
    },
    {
      icon: GraduationCap,
      title: 'Учебно-тактические тренировки',
      description: 'Оценка действий персонала в учебных сценариях',
      features: ['Запись тренировок', 'Анализ действий', 'Отчёты по эффективности'],
      color: 'from-purple-500 to-pink-500',
    },
  ];

  return (
    <section className="py-20 bg-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnptMCAzYy0xLjY1NyAwLTMgMS4zNDMtMyAzczEuMzQzIDMgMyAzIDMtMS4zNDMgMy0zLTEuMzQzLTMtMy0zeiIgZmlsbD0iIzFmMjkzNyIvPjwvZz48L3N2Zz4=')] opacity-20"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-6 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-400 text-sm font-semibold">
            ОБЛАСТИ ПРИМЕНЕНИЯ
          </div>

          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Где Используется{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Наша Система
            </span>
          </h2>
          <p className="text-xl text-gray-400">
            Универсальное решение для промышленной безопасности
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {applications.map((app, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/20 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500"></div>

              <div className="relative">
                <div className={`inline-flex p-4 bg-gradient-to-br ${app.color} rounded-xl mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <app.icon className="w-10 h-10 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-4">
                  {app.title}
                </h3>

                <p className="text-gray-400 mb-6 leading-relaxed">
                  {app.description}
                </p>

                <div className="space-y-3">
                  {app.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></div>
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-gray-700 group-hover:border-cyan-500/30 transition-colors">
                  <button className="text-cyan-400 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                    Узнать больше
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
