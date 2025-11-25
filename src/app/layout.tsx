import type { Metadata } from "next";
import "./globals.css";
import { fonts } from "./fonts";
import { ClerkProvider } from "@clerk/nextjs";
import { getMetadata } from "../lib/metadata";

export const metadata: Metadata = getMetadata();

export default function RootLayout(props: LayoutProps<"/">) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={`${fonts.familjen.className} antialiased`}>
          <main>{props.children}</main>
        </body>
      </html>
    </ClerkProvider>
  );
}
