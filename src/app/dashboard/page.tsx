'use client';

import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { 
  Rocket, 
  ChevronRight, 
  Calendar, 
  TrendingUp, 
  AlertCircle,
  ArrowLeft
} from 'lucide-react';
import Link from 'next/link';
import styles from './dashboard.module.css';

interface Report {
  id: string;
  created_at: string;
  title: string;
  profitability_score: number;
  risk_level: string;
}

export default function Dashboard() {
  const [reports, setReports] = useState<Report[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchReports() {
      try {
        if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
          setError('Supabase credentials not configured.');
          return;
        }

        const { data, error } = await supabase
          .from('reports')
          .select('id, created_at, title, profitability_score, risk_level')
          .order('created_at', { ascending: false });

        if (error) throw error;
        setReports(data || []);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchReports();
  }, []);

  return (
    <main className={styles.main}>
      <div className="glow-mesh" />
      
      <header className={styles.header}>
        <div className="container">
          <Link href="/" className={styles.backLink}>
            <ArrowLeft size={18} />
            Back to Validator
          </Link>
          <h1 className={styles.title}>Your Idea History</h1>
        </div>
      </header>

      <section className="container">
        {isLoading ? (
          <div className={styles.emptyState}>
            <div className={styles.loader} />
            <p>Loading your reports...</p>
          </div>
        ) : error ? (
          <div className={styles.errorCard}>
            <AlertCircle size={40} />
            <h3>Connection Error</h3>
            <p>{error}</p>
            <Button variant="secondary" onClick={() => window.location.reload()}>Try Again</Button>
          </div>
        ) : reports.length === 0 ? (
          <div className={styles.emptyState}>
            <Rocket size={48} className={styles.emptyIcon} />
            <h3>No reports found</h3>
            <p>Go back and validate your first startup idea!</p>
            <Link href="/">
              <Button>Validate Idea</Button>
            </Link>
          </div>
        ) : (
          <div className={styles.list}>
            {reports.map((report) => (
              <Card key={report.id} className={styles.reportItem}>
                <div className={styles.itemContent}>
                  <div className={styles.itemInfo}>
                    <h4>{report.title}</h4>
                    <div className={styles.meta}>
                      <span className={styles.metaItem}>
                        <Calendar size={14} />
                        {new Date(report.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  
                  <div className={styles.itemStats}>
                    <div className={styles.stat}>
                      <span className={styles.statLabel}>Profitability</span>
                      <span className={`${styles.statValue} ${report.profitability_score >= 80 ? styles.high : styles.mid}`}>
                        {report.profitability_score}%
                      </span>
                    </div>
                    <div className={styles.stat}>
                      <span className={styles.statLabel}>Risk</span>
                      <span className={styles.statValue}>{report.risk_level}</span>
                    </div>
                  </div>

                  <Link href={`/dashboard/${report.id}`}>
                    <Button variant="ghost" className={styles.viewBtn}>
                      View Details
                      <ChevronRight size={18} />
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
