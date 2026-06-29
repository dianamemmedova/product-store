import { motion } from 'framer-motion';

export default function AboutPage() {
  return (
    <div className="page">
      <motion.div
        className="about-wrap"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}>
        <h1 className="page-title">Haqqımızda</h1>
        <p className="about-text">
          Mağazam — ən keyfiyyətli məhsulları ən əlverişli qiymətlərlə təqdim edən
          onlayn mağazadır. Bizim məqsədimiz sizə ən yaxşı alış-veriş təcrübəsini yaşatmaqdır.
        </p>
        <div className="about-stats">
          {[
            { num: '1000+', label: 'Məhsul' },
            { num: '50K+', label: 'Müştəri' },
            { num: '4.8', label: 'Ortalama Reytinq' },
            { num: '24/7', label: 'Dəstək' },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              className="about-stat"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}>
              <span className="about-num">{s.num}</span>
              <span className="about-lbl">{s.label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}