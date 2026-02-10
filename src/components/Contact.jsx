import { motion } from 'framer-motion'
import { Mail, Linkedin, Github } from 'lucide-react'

export default function Contact() {
  return (
    <section
      id="contact"
      data-section="contact"
      className="section-wrapper bg-navy-dark"
    >
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white border-b-2 border-tech-blue pb-4 inline-block">
            Contact
          </h2>

          <p className="text-slate-400 mt-8 mb-12">
            메일 또는 연락처로 편하게 연락 주세요.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            {/* Email */}
            <a
              href="mailto:Sidus97@naver.com"
              className="flex items-center gap-3 px-6 py-4 bg-navy-card border border-tech-blue/30 rounded-lg hover:border-tech-blue/60 hover:bg-navy-card/80 transition-all duration-200 group"
            >
              <Mail size={20} className="text-tech-blue group-hover:scale-110 transition-transform" />
              <span className="text-slate-300 font-medium">Sidus97@naver.com</span>
            </a>

            {/* LinkedIn Placeholder */}
            <a
              href="#"
              className="flex items-center gap-3 px-6 py-4 bg-navy-card border border-slate-600/30 rounded-lg cursor-not-allowed opacity-60"
              onClick={(e) => e.preventDefault()}
              title="추후 업데이트 예정"
            >
              <Linkedin size={20} className="text-slate-500" />
              <span className="text-slate-500 font-medium">LinkedIn</span>
            </a>

            {/* GitHub Placeholder */}
            <a
              href="#"
              className="flex items-center gap-3 px-6 py-4 bg-navy-card border border-slate-600/30 rounded-lg cursor-not-allowed opacity-60"
              onClick={(e) => e.preventDefault()}
              title="추후 업데이트 예정"
            >
              <Github size={20} className="text-slate-500" />
              <span className="text-slate-500 font-medium">GitHub</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
