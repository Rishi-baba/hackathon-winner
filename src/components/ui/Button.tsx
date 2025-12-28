import React from 'react';
import { cn } from '../../lib/utils';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
    icon?: React.ElementType;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', isLoading, icon: Icon, children, ...props }, ref) => {

        const variants = {
            primary: "bg-radar-500 text-military-950 font-semibold hover:bg-radar-400 shadow-[0_0_15px_rgba(45,255,122,0.4)] border border-transparent",
            secondary: "bg-transparent border border-military-600 text-military-100 hover:border-radar-500 hover:text-radar-500 hover:bg-radar-900/10",
            ghost: "bg-transparent text-military-300 hover:text-white hover:bg-military-800",
            danger: "bg-red-900/20 text-red-500 border border-red-900 hover:bg-red-900/40 hover:border-red-500",
        };

        const sizes = {
            sm: "h-8 px-3 text-xs uppercase tracking-wider",
            md: "h-10 px-5 text-sm uppercase tracking-wider",
            lg: "h-12 px-8 text-base uppercase tracking-widest",
        };

        return (
            <button
                ref={ref}
                className={cn(
                    "relative inline-flex items-center justify-center transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none font-display",
                    variants[variant],
                    sizes[size],
                    className
                )}
                disabled={isLoading || props.disabled}
                {...props}
            >
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {!isLoading && Icon && <Icon className="mr-2 h-4 w-4" />}
                {children}

                {/* Corner Accents for Tech Feel */}
                {variant !== 'ghost' && (
                    <>
                        <span className="absolute top-0 left-0 w-[2px] h-[2px] bg-current opacity-50" />
                        <span className="absolute bottom-0 right-0 w-[2px] h-[2px] bg-current opacity-50" />
                    </>
                )}
            </button>
        );
    }
);

Button.displayName = "Button";
