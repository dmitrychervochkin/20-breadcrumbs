import "./breadcrumbs.css";
import type { ReactNode } from "react";

interface LinkProps {
    children: ReactNode;
    link: string;
}

export const Link = ({ children, link }: LinkProps) => {
    const currentPath = window.location.pathname;
    const isActive = currentPath === link;

    return (
        <a
            className={isActive ? "current" : ""}
            aria-current={isActive ? "page" : undefined}
            href={link}
        >
            {children}
        </a>
    );
};
