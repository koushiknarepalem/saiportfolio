import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, Environment, Stars } from '@react-three/drei';
import Scene from './components/Scene';
import { Mail, Code, User, ExternalLink, ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';

const Section = ({ children, className, id, style }) => (
  <section id={id} className={`container ${className}`} style={style}>
    {children}
  </section>
);

function App() {
  return (
    <div className="portfolio-omar">
      {/* 3D Background */}
      <div className="canvas-bg">
        <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
          <Suspense fallback={null}>
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
            <Scene isMinimal />
            <Environment preset="city" />
          </Suspense>
          <ambientLight intensity={0.5} />
        </Canvas>
      </div>

      <nav className="nav">
        <div style={{ fontWeight: 800, fontSize: '1.2rem' }}>SAI.P</div>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <a href="#works" style={{ color: 'inherit', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600 }}>Works</a>
          <a href="#about" style={{ color: 'inherit', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600 }}>About</a>
          <a href="#contact" style={{ color: 'inherit', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600 }}>Contact</a>
        </div>
      </nav>

      <main>
        {/* HERO SECTION */}
        <Section className="hero">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="tag"
          >
            Available for Internships
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Sai <span style={{ color: 'var(--accent)' }}>Narepalem.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{ maxWidth: '600px', fontSize: '1.4rem' }}
          >
            I'm a Computer Science student at Bapatla Engineering College, 
            building high-fidelity digital solutions.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            style={{ position: 'absolute', bottom: '4rem', left: '2rem' }}
          >
            <ArrowDown className="accent-text" />
          </motion.div>
        </Section>

        {/* WORKS SECTION */}
        <Section id="works" className="works">
          <span className="tag">Selected Works</span>
          <div className="grid">
            <div className="card">
              <span className="tag" style={{ color: 'var(--text-secondary)' }}>Education</span>
              <h2>B.Tech CSE</h2>
              <p>2nd Year at Bapatla Engineering College. Specialized in AI & Machine Learning.</p>
              <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem' }}>
                <span className="tag" style={{ margin: 0 }}>2022-2026</span>
              </div>
            </div>

            <div className="card">
              <span className="tag" style={{ color: 'var(--text-secondary)' }}>Experience</span>
              <h2>Internships</h2>
              <p>Software Development, Web Development, and Java Developer Internships completed.</p>
              <div style={{ marginTop: '1.5rem' }}>
                <ExternalLink size={20} className="accent-text" />
              </div>
            </div>

            <div className="card">
              <span className="tag" style={{ color: 'var(--text-secondary)' }}>Certificates</span>
              <h2>Java & Python</h2>
              <p>Certified professional in Java and Python programming languages as of 2025.</p>
            </div>
          </div>
        </Section>

        {/* ABOUT SECTION */}
        <Section id="about" style={{ background: 'var(--bg-secondary)', padding: '150px 0' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
            <div>
              <h2 style={{ fontSize: '4rem' }}>Skills & <br /> Strengths</h2>
            </div>
            <div>
              <p style={{ marginBottom: '2rem' }}>
                Leveraging core languages like C, Java, and Web technologies 
                to solve complex problems. Focused on time management and 
                continuous learning.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                {['React', 'Three.js', 'Java', 'Python', 'C Language', 'Web Dev'].map(skill => (
                  <span key={skill} className="card" style={{ padding: '0.5rem 1rem', borderRadius: '100px' }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* CONTACT SECTION */}
        <Section id="contact" style={{ textAlign: 'center', padding: '200px 0' }}>
          <h2 style={{ fontSize: '5rem' }}>Let's talk.</h2>
          <p style={{ marginBottom: '3rem' }}>koushiknarepalem357@gmail.com</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem' }}>
            <a href="/SAI_RESUME1.docx" download="Sai_Narepalem_Resume.docx" className="btn btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }}>
              Download Resume
            </a>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <Code size={24} />
              <User size={24} />
            </div>
          </div>
        </Section>
      </main>

      <footer className="container" style={{ padding: '4rem 2rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
        <div>© 2026 KOUSHIK VENKAT SAI</div>
        <div>DESIGN INSPIRED BY OMAR TEMPLATE</div>
      </footer>
    </div>
  );
}

export default App;
