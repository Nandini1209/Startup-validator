'use client';

import React, { useState } from 'react';
import { IdeaForm } from '@/components/IdeaForm';
import { ValidationReport } from '@/components/ValidationReport';
import { Rocket, History } from 'lucide-react';
import { motion } from 'framer-motion';
import styles from './page.module.css';

export default function Home() {
  const [report, setReport] = useState<any>(null);

  const handleValidationSuccess = (data: any) => {
    setReport(data);
    // Smooth scroll to results
    setTimeout(() => {
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }, 100);
  };

  return (
    <main className={styles.main}>
      <div className="glow-mesh" />
      
      <header className={styles.header}>
        <div className={`container ${styles.headerContent}`}>
          <div className={styles.logo}>
            <Rocket className={styles.logoIcon} size={28} />
            <span>IdeaSpark AI</span>
          </div>
          <nav className={styles.nav}>
            <a href="/dashboard" className={styles.navLink}>
              <History size={18} />
              Dashboard
            </a>
          </nav>
        </div>
      </header>

      <section className={styles.hero}>
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className={styles.heroText}
          >
            <h1>Validate Your <span className="text-gradient">Startup Idea</span> in Seconds</h1>
            <p>Skip the guesswork. Get an instant, data-backed analysis of your next big thing with the power of Gemini.</p>
          </motion.div>
          
          <IdeaForm onSuccess={handleValidationSuccess} />
        </div>
      </section>

      {report && (
        <section className={styles.results}>
          <div className="container" id="results">
            <h2 className={styles.resultsTitle}>Deep Dive <span className="text-gradient">Validation</span></h2>
            <ValidationReport data={report} />
          </div>
        </section>
      )}

      <footer className={styles.footer}>
        <div className="container">
          <p>© 2026 IdeaSpark AI. Built for Schmooze Media Technical Assignment.</p>
        </div>
      </footer>
    </main>
  );
}
