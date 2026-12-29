import type { ReactNode } from 'react';

export type MessageProps = {
  title: string;
  text?: string;
  tone?: 'neutral' | 'error';
  action?: ReactNode;
};
