import React from 'react';
import Icon from './icon';
import { cva, type VariantProps } from 'class-variance-authority';
import Text from './text';
import SpinnerIcon from "../assets/icons/spinner.svg?react"

export const buttonVariants = cva(`flex items-center justify-center cursor-pointer transition rounded-lg group gap-2`, {
    variants: {
        variant: {
            primary: 'bg-gray-200 hover:bg-pink-light',
        },
        size: {
            md: 'h-14 py-4 px-5',
        },
        disabled: {
            true: 'opacity-50 pointer-events-none',
        },
        border: {
            border: "border-2 border-solid border-pink-light hover:border"
        }
    },
    defaultVariants: {
        variant: 'primary',
        size: 'md',
        disabled: false,
        border: 'border'
    },
})
export const buttonTextVariants = cva("", {
    variants: {
        variant: {
            primary: "text-gray-400",
        },
        size: {
            md: "text-md",
        }
    },
    defaultVariants: {
        variant: "primary",
    }
});
export const buttonIconVariants = cva("transition", {
    variants: {
        variant: {
            primary: "fill-pink-base"
        },
        size: {
            md: "w-5 h-5"
        }
    },
    defaultVariants: {
        variant: "primary",
        size: "md",
    }
})

interface ButtonProps extends Omit<React.ComponentProps<"button">, "size" | "disabled">, VariantProps<typeof buttonVariants> {
    icon?: React.ComponentProps<typeof Icon>['svg'];
    handling?: boolean;
    onClick: () => void;
    className?: string;
    children: React.ReactNode;
}

export default function Button({
    variant,
    size,
    disabled,
    className,
    children,
    handling,
    icon,
    ...props
}: ButtonProps) {
    return (
        <button
            className={buttonVariants({
                variant,
                size,
                disabled,
                className
            })}
            {...props} >
            {icon &&
                (
                    <Icon
                        svg={handling ? SpinnerIcon : icon}
                        animate={handling}
                        className={buttonIconVariants({ variant, size })}
                    />
                )}
            <Text
                variant="body-md-bold"
                className={buttonTextVariants({ variant })}>
                {children}
            </Text>
        </button>
    )
}


