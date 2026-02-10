import { motion } from 'framer-motion'

export default function Projects() {
  return (
    <section
      id="projects"
      data-section="projects"
      className="section-wrapper bg-gradient-to-b from-navy-dark via-navy-dark to-navy-dark"
    >
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-white border-b-2 border-tech-blue pb-4 inline-block">
            Projects
          </h2>

          <div className="mt-12 p-8 bg-navy-card border border-tech-blue/30 rounded-lg">
            <p className="text-slate-400 text-lg">
              흥미로운 프로젝트들을 준비 중입니다.
            </p>
            <p className="text-slate-500 text-sm mt-2">
              추후 업데이트 예정입니다.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
