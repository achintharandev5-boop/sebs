import type { ComponentPropsWithoutRef } from 'react';
import { cn } from '@/lib/utils';

type CardProps = ComponentPropsWithoutRef<'article'> & {
  as?: 'article' | 'figure' | 'div' | 'section';
};

export function Card({ as: Tag = 'article', className, ...props }: CardProps) {
  return <Tag className={cn('ds-card', className)} {...props} />;
}
