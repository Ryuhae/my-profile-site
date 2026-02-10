import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section
      id="home"
      data-section="home"
      className="min-h-screen flex items-center justify-center pt-20 section-wrapper"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-5xl"
      >
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-white leading-tight max-w-5xl">
          공정 설계·자동화·데이터 분석으로<br />
          현장을 개선하는 엔지니어
        </h1>

        <p className="text-base sm:text-lg text-slate-400 mb-8 leading-relaxed max-w-3xl">
          제조공정 설계, 자동화 시스템 구축, 데이터 기반 분석으로<br />
          현장의 효율성과 품질을 개선합니다.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#projects"
            className="px-8 py-3 bg-tech-blue text-navy-dark font-semibold rounded hover:opacity-90 transition-opacity duration-200"
          >
            프로젝트 보기
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border-2 border-tech-blue text-tech-blue font-semibold rounded hover:bg-tech-blue/10 transition-colors duration-200"
          >
            연락하기
          </a>
        </div>
      </motion.div>
    </section>
  )
}
