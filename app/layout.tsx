import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./sections-responsive.css";

export const metadata: Metadata = {
  title: "Christian Duarte Rojas — Full Stack Developer",
  description:
    "Christian Duarte Rojas, Full Stack Developer en Bogotá. Desarrollo productos web con React, NestJS, TypeScript y APIs REST.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen">
        <div className="min-h-screen w-full">{children}</div>
      </body>
    </html>
  );
}
