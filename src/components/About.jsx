import { motion } from 'framer-motion'

export default function About() {
  return (
    <section
      id="about"
      data-section="about"
      className="section-wrapper bg-gradient-to-b from-navy-dark via-navy-dark to-navy-dark"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-white border-b-2 border-tech-blue pb-4 inline-block">
            About
          </h2>

          <div className="space-y-6 text-slate-300 leading-relaxed">
            <p className="text-lg">
              안녕하세요. 저는 자동차 업계에서 제조 공정설계 및 개발을 담당하고 있습니다.
            </p>

            <p>
              다양한 제조 환경에서 공정 레이아웃 설계, 자동화 시스템 구축, 데이터 기반 품질 개선 등을 경험했습니다.<br />
              AutoCAD와 Inventor를 활용한 설계, Python과 VBA를 통한 데이터 분석 자동화, SAP와 PLC 프로그래밍을 통한 현장 제어까지<br />
              다양한 영역에서 문제 해결에 기여해왔습니다.
            </p>

            <p>
              FMEA, QA Matrix 등의 제조 방법론을 바탕으로 공정의 리스크를 분석하고 개선 방안을 도출하는 데 중점을 두고 있습니다.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
