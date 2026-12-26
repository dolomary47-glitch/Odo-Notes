import { ReactNode } from 'react';

export const ODO_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({ children, className = '' }: RevealProps) {
  return <div className={className}>{children}</div>;
}

interface StaggerProps {
  children: ReactNode;
  className?: string;
}

export function StaggerGroup({ children, className = '' }: StaggerProps) {
  return <div className={className}>{children}</div>;
}

export function StaggerItem({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}
