'use client';

import React, { useState } from 'react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Sparkles, AlertCircle } from 'lucide-react';
import styles from './IdeaForm.module.css';

interface IdeaFormProps {
  onSuccess: (data: any) => void;
}

export const IdeaForm: React.FC<IdeaFormProps> = ({ onSuccess }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!title || !description) {
      setError('Please fill in both the title and the description.');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Validation failed. Please check your API key.');
      }

      onSuccess(data);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className={`${styles.formCard} glass-panel`}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.header}>
          <div className={styles.iconWrapper}>
            <Sparkles size={24} className={styles.icon} />
          </div>
          <div>
            <h3>Validate Your Idea</h3>
            <p className={styles.subtitle}>Get an AI-powered deep dive into your startup concept.</p>
          </div>
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="title">Idea Title</label>
          <input
            id="title"
            type="text"
            className="input-field"
            placeholder="e.g., AI-Powered Pet Groomer"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={isLoading}
          />
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="description">Detailed Description</label>
          <textarea
            id="description"
            className="input-field"
            rows={5}
            placeholder="Describe the problem, your solution, and how it works..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={isLoading}
          />
        </div>

        {error && (
          <div className={styles.errorBanner}>
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <Button type="submit" isLoading={isLoading} className={styles.submitBtn}>
          Generate AI Validation Report
        </Button>
      </form>
    </Card>
  );
};
