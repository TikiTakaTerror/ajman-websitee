import React from "react";
import Link from "next/link";
import { LucideIcon } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost" | "whatsapp";
    size?: "sm" | "md" | "lg";
    href?: string;
    target?: string;
    rel?: string;
    icon?: LucideIcon;
    fullWidth?: boolean;
}

export function Button({
    children,
    variant = "primary",
    size = "md",
    href,
    target,
    rel,
    icon: Icon,
    fullWidth,
    className = "",
    ...props
}: ButtonProps) {
    const baseStyles = "inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2";

    const variants = {
        primary: "bg-rose-600 text-white hover:bg-rose-700 focus:ring-rose-500",
        secondary: "bg-gray-900 text-white hover:bg-gray-800 focus:ring-gray-900",
        outline: "border-2 border-gray-200 text-gray-900 hover:border-gray-900 hover:bg-gray-50 focus:ring-gray-900",
        ghost: "text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:ring-gray-500",
        whatsapp: "bg-[#25D366] text-white hover:bg-[#128C7E] focus:ring-[#25D366]",
    };

    const sizes = {
        sm: "px-3 py-1.5 text-sm gap-1.5",
        md: "px-5 py-2.5 text-base gap-2",
        lg: "px-8 py-4 text-lg gap-2",
    };

    const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? "w-full" : ""} ${className}`;

    if (href) {
        return (
            <Link href={href} className={classes} target={target} rel={rel}>
                {Icon && <Icon className={size === "sm" ? "w-4 h-4" : "w-5 h-5"} />}
                {children}
            </Link>
        );
    }

    return (
        <button className={classes} {...props}>
            {Icon && <Icon className={size === "sm" ? "w-4 h-4" : "w-5 h-5"} />}
            {children}
        </button>
    );
}
