import { motion } from 'framer-motion'

export default function Skills() {
  const skillCategories = [
    {
      title: '프로세스 설계',
      skills: ['AutoCAD', 'Inventor', 'MATLAB'],
      description: '공정 레이아웃 설계 및 시뮬레이션 경험',
      level: 'Intermediate',
    },
    {
      title: '데이터 분석',
      skills: ['Python', 'Excel/VBA', 'R'],
      description: '검사/생산 데이터 정리 자동화 및 리포트 생성 경험',
      level: 'Intermediate',
    },
    {
      title: '제조 방법론',
      skills: ['Six Sigma', 'FMEA', 'QA Matrix'],
      description: '공정 리스크 분석 및 품질 개선 항목 도출 경험',
      level: 'Intermediate',
    },
    {
      title: '시스템',
      skills: ['SAP', 'PLC Programming'],
      description: 'I/O 구성, 인터락 로직 등 현장 제어 로직 설계 경험',
      level: 'Intermediate',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section
      id="skills"
      data-section="skills"
      className="section-wrapper bg-navy-dark"
    >
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-bold mb-12 text-white border-b-2 border-tech-blue pb-4 inline-block"
        >
          Skills
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="bg-navy-card border border-tech-blue/30 rounded-lg p-6 hover:border-tech-blue/60 transition-colors duration-200"
            >
              <h3 className="text-xl font-bold text-tech-blue mb-3">
                {category.title}
              </h3>

              <p className="text-slate-400 text-sm mb-4">
                {category.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-tech-blue/10 border border-tech-blue/40 rounded-full text-sm text-tech-blue font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">경험도</span>
                <span
                  className={`text-xs font-semibold ${
                    category.level === 'Intermediate'
                      ? 'text-tech-blue'
                      : 'text-slate-400'
                  }`}
                >
                  {category.level}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
