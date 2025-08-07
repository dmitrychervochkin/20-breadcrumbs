import type { ReactElement, ReactNode } from "react";
import "./breadcrumbs.css";
import React from "react";

interface BreadcrumbsProps {
    separator?: ">" | "-" | "/";
    children: ReactNode;
}

export const Breadcrumbs = ({
    children,
    separator = ">",
}: BreadcrumbsProps) => {
    const childArray = React.Children.toArray(children) as ReactElement[];
    return (
        <div className="breadcrumbs">
            {childArray.map((child, idx) => (
                <React.Fragment key={idx}>
                    {child}
                    {idx < childArray.length - 1 && (
                        <span className="separator">{separator}</span>
                    )}
                </React.Fragment>
            ))}
        </div>
    );
};
