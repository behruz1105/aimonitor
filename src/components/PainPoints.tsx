import { AlertTriangle, User, Eye, Clock } from 'lucide-react';

export default function PainPoints() {
  const problems = [
    {
      icon: AlertTriangle,
      title: '70% аварий — результат отсутствия контроля',
      description: 'Позднее выявление неисправностей и отсутствие постоянного наблюдения приводит к технологическим авариям.',
      color: 'from-red-500 to-orange-500',
    },
    {
      icon: User,
      title: 'Человеческий фактор',
      description: 'Стресс, усталость, шум и потеря концентрации – главная причина риска.',
      color: 'from-orange-500 to-yellow-500',
    },
    {
      icon: Eye,
      title: 'Диспетчер не видит всё',
      description: 'Одновременно следить за десятками камер физически невозможно.',
      color: 'from-yellow-500 to-amber-500',
    },
    {
      icon: Clock,
      title: 'Отсутствие 24/7 контроля',
      description: 'Без непрерывного мониторинга безопасность снижается.',
      color: 'from-amber-500 to-red-500',
    },
  ];

  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Проблемы Промышленной{' '}
            <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
              Безопасности
            </span>
          </h2>
          <p className="text-xl text-gray-400">
            Что происходит без интеллектуального мониторинга
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/20 hover:-translate-y-2"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-cyan-500/0 group-hover:from-cyan-500/5 group-hover:to-blue-500/5 rounded-2xl transition-all duration-300"></div>

              <div className="relative">
                <div className={`inline-flex p-4 bg-gradient-to-br ${problem.color} rounded-xl mb-4 shadow-lg`}>
                  <problem.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-xl font-bold text-white mb-3 leading-tight">
                  {problem.title}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  {problem.description}
                </p>

                <div className="mt-4 h-1 w-0 group-hover:w-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-500"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
