import React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-none font-semibold font-sans uppercase tracking-wider transition disabled:pointer-events-none disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
  {
    variants: {
      variant: {
        gradient: 'bg-emote-accent text-emote-accent-ink shadow-glow hover:-translate-y-px hover:shadow-glow-lg hover:brightness-110 active:translate-y-0',
        default: 'bg-primary text-primary-foreground shadow-glow hover:-translate-y-px hover:shadow-glow-lg hover:brightness-110 active:translate-y-0',
        outline:
          'rounded-none border border-border bg-card text-secondary-foreground shadow-sm hover:border-emote-accent/60 hover:bg-accent',
        ghost: 'rounded-none text-muted-foreground hover:bg-accent hover:text-foreground',
        destructive:
          'rounded-none text-destructive hover:bg-destructive/10 focus-visible:ring-destructive',
        icon: 'h-10 w-10 rounded-none border border-border bg-card text-muted-foreground shadow-sm hover:border-emote-border-strong hover:bg-accent hover:text-foreground',
      },
      size: {
        default: 'px-6 py-2.5 text-emote-muted',
        sm: 'px-4 py-2 text-emote-muted',
        lg: 'px-8 py-3 text-emote-body',
        icon: 'h-10 w-10 shrink-0',
      },
    },
    compoundVariants: [
      {
        variant: 'icon',
        size: 'default',
        class: 'p-0',
      },
    ],
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : 'button';
  return <Comp className={cn(buttonVariants({ variant, size }), className)} ref={ref} {...props} />;
});
Button.displayName = 'Button';

export { Button, buttonVariants };
