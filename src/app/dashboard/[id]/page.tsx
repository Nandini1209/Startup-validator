'use client';

import React, { use, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { ValidationReport } from '@/components/ValidationReport';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import styles from '../dashboard.module.css';

interface FullReport {
  id: string;
  created_at: string;
  title: string;
  description: string;
  problem: string;
  customer: string;
  market: string;
  competitor: (string | { name: string; differentiation: string })[];
  tech_stack: string[];
  risk_level: 'Low' | 'Medium' | 'High';
  profitability_score: number;
  justification: string;
}

export default function ReportDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [report, setReport] = useState<FullReport | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchReport() {
      try {
        const { data, error } = await supabase
          .from('reports')
          .select('*')
          .eq('id', id)
          .single();

        if (error) throw error;
        setReport(data as FullReport);
      } catch (err: any) {
        setError(err.message || 'Failed to load report.');
      } finally {
        setIsLoading(false);
      }
    }

    fetchReport();
  }, [id]);

  return (
    <main className={styles.main}>
      <div className="glow-mesh" />

      <header className={styles.header}>
        <div className="container">
          <Link href="/dashboard" className={styles.backLink}>
            <ArrowLeft size={18} />
            Back to History
          </Link>
          <h1 className={styles.title}>{report?.title ?? 'Report Details'}</h1>
        </div>
      </header>

      <section className="container">
        {isLoading ? (
          <div className={styles.emptyState}>
            <div className={styles.loader} />
            <p>Loading report...</p>
          </div>
        ) : error ? (
          <div className={styles.errorCard}>
            <AlertCircle size={40} />
            <h3>Error Loading Report</h3>
            <p>{error}</p>
            <Link href="/dashboard">
              <Button variant="secondary">Go Back</Button>
            </Link>
          </div>
        ) : report ? (
          <ValidationReport data={report} />
        ) : null}
      </section>
    </main>
  );
}
