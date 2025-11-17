import React, { JSX } from "react";
import { Handjet, Goldman } from "next/font/google";

/**
 * Use next/font/google to load fonts (Handjet for headings, Goldman for body/smaller text).
 * Adjust subsets/weights as needed.
 */
const handjet = Handjet({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-handjet",
});

const goldman = Goldman({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-goldman",
});

type Variant = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "body" | "small";

interface TextProps extends React.HTMLAttributes<HTMLElement> {
  variant?: Variant;
  color?: string;
  // user requested "classname" prop name
  classname?: string;
  children?: React.ReactNode;
}

/**
 * Typography component that uses Handjet for headings and Goldman for body/smaller text.
 * Props: variant, color, classname
 * Uses JSX (no React.createElement).
 */
export default function Text(props: TextProps) {
  const {
    variant = "body",
    color = "#1E1E1E",
    classname,
    children,
    ...rest
  } = props;
  // separate any incoming className/style from rest so we can merge
  const {
    className: restClassName,
    style: restStyle,
    ...domProps
  } = rest as any;

  const tagMap: Record<Variant, keyof JSX.IntrinsicElements> = {
    h1: "h1",
    h2: "h2",
    h3: "h3",
    h4: "h4",
    h5: "h5",
    h6: "h6",
    body: "p",
    small: "small",
  };

  const sizeMap: Record<
    Variant,
    { fontSize: string; lineHeight?: string; fontWeight?: number }
  > = {
    h1: { fontSize: "2.25rem", lineHeight: "1.1", fontWeight: 700 },
    h2: { fontSize: "1.875rem", lineHeight: "1.15", fontWeight: 700 },
    h3: { fontSize: "1.5rem", lineHeight: "1.2", fontWeight: 700 },
    h4: { fontSize: "1.25rem", lineHeight: "1.25", fontWeight: 600 },
    h5: { fontSize: "1rem", lineHeight: "1.3", fontWeight: 600 },
    h6: { fontSize: "0.875rem", lineHeight: "1.3", fontWeight: 600 },
    body: { fontSize: "1rem", lineHeight: "1.6", fontWeight: 400 },
    small: { fontSize: "0.875rem", lineHeight: "1.4", fontWeight: 400 },
  };

  const isHeading = variant.startsWith("h");

  const baseStyle: React.CSSProperties = {
    margin: 0,
    color,
    ...sizeMap[variant],
  };

  // use the next/font generated className for fonts
  const fontClass = isHeading ? handjet.className : goldman.className;

  const combinedClassName = [fontClass, classname, restClassName]
    .filter(Boolean)
    .join(" ");

  const Tag = tagMap[variant] as any;

  return (
    <Tag
      {...domProps}
      className={combinedClassName || undefined}
      style={{ ...baseStyle, ...(restStyle || {}) }}
    >
      {children}
    </Tag>
  );
}
