'use client';

import React from 'react';
import { Card } from './ui/Card';
import { motion } from 'framer-motion';
import { 
  Users, 
  Target, 
  Briefcase, 
  Cpu, 
  ShieldAlert, 
  TrendingUp, 
  CheckCircle2,
  AlertTriangle,
  Flame
} from 'lucide-react';
import styles from './ValidationReport.module.css';

interface Competitor {
  name?: string; // Some AIs might return different field names, I'll handle that
  differentiation: string;
}

interface ValidationReportProps {
  data: {
    title: string;
    problem: string;
    customer: string;
    market: string;
    competitor: (string | { name: string, differentiation: string })[];
    tech_stack: string[];
    risk_level: 'Low' | 'Medium' | 'High';
    profitability_score: number;
    justification: string;
  };
}

export const ValidationReport: React.FC<ValidationReportProps> = ({ data }) => {
  // Helper to safely render AI output which might occasionally be an object instead of a string
  const renderSafe = (val: any): React.ReactNode => {
    if (val === null || val === undefined) return '';
    if (typeof val === 'string' || typeof val === 'number') return val;
    if (typeof val === 'object') {
      // Try to extract the most meaningful string from the object
      return val.description || val.text || val.summary || val.name || JSON.stringify(val);
    }
    return String(val);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return styles.scoreHigh;
    if (score >= 50) return styles.scoreMed;
    return styles.scoreLow;
  };

  const getRiskIcon = (level: any) => {
    const l = typeof level === 'string' ? level.toLowerCase() : '';
    switch (l) {
      case 'low': return <CheckCircle2 size={18} className={styles.riskLow} />;
      case 'high': return <Flame size={18} className={styles.riskHigh} />;
      default: return <AlertTriangle size={18} className={styles.riskMed} />;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={styles.reportContainer}
    >
      <div className={styles.mainGrid}>
        {/* Score & Risk Section */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
          <Card className={`${styles.scoreCard} glass-panel`}>
            <div className={styles.scoreContent}>
              <div className={`${styles.scoreCircle} ${getScoreColor(data.profitability_score)}`}>
                <span className={styles.scoreValue}>{renderSafe(data.profitability_score)}</span>
                <span className={styles.scoreLabel}>Profitability Score</span>
              </div>
              <div className={styles.scoreDetails}>
                <div className={styles.badgeRow}>
                  <span className={styles.riskBadge}>
                    {getRiskIcon(data.risk_level)}
                    {renderSafe(data.risk_level)} Risk
                  </span>
                </div>
                <p className={styles.justification}>"{renderSafe(data.justification)}"</p>
              </div>
            </div>
          </Card>
        </motion.div>
 
        {/* Essential Insights */}
        <div className={styles.insightGrid}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className={`${styles.insightCard} glass-panel`}>
              <div className={styles.insightHeader}>
                <Target size={24} color="var(--primary)" />
                <h4>Problem Summary</h4>
              </div>
              <p>{renderSafe(data.problem)}</p>
            </Card>
          </motion.div>
 
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className={`${styles.insightCard} glass-panel`}>
              <div className={styles.insightHeader}>
                <Users size={24} color="var(--accent)" />
                <h4>Customer Persona</h4>
              </div>
              <p>{renderSafe(data.customer)}</p>
            </Card>
          </motion.div>
 
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card className={`${styles.insightCard} glass-panel`}>
              <div className={styles.insightHeader}>
                <TrendingUp size={24} color="var(--accent-secondary)" />
                <h4>Market Overview</h4>
              </div>
              <p>{renderSafe(data.market)}</p>
            </Card>
          </motion.div>
        </div>
 
        {/* Competitors and Tech Stack */}
        <div className={styles.secondaryGrid}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Card className={`${styles.listCard} glass-panel`}>
              <div className={styles.insightHeader}>
                <Briefcase size={22} color="var(--primary)" />
                <h4>Top 3 Competitors</h4>
              </div>
              <ul className={styles.list}>
                {Array.isArray(data.competitor) && data.competitor.map((comp, i) => (
                  <li key={i} className={styles.listItem}>
                    <div className={styles.bullet} />
                    <span>
                      {typeof comp === 'string' ? comp : 
                       (comp && typeof comp === 'object') ? `${renderSafe((comp as any).name)}: ${renderSafe((comp as any).differentiation || (comp as any).description)}` : 
                       renderSafe(comp)}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>
 
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <Card className={`${styles.listCard} glass-panel`}>
              <div className={styles.insightHeader}>
                <Cpu size={22} color="var(--accent-secondary)" />
                <h4>Recommended Tech Stack</h4>
              </div>
              <div className={styles.tagGroup}>
                {Array.isArray(data.tech_stack) && data.tech_stack.map((tech, i) => (
                  <span key={i} className={styles.tag}>{renderSafe(tech)}</span>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};
