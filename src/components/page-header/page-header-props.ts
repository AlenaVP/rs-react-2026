import type { ReactNode } from 'react';

export type PageHeaderProps = {
  eyebrow: string;
  title: string;
  visual?: ReactNode;
  children?: ReactNode;
};
