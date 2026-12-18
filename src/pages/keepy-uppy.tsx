import { ReactElement, useEffect, useRef } from "react";
import Head from "next/head";
import Link from "next/link";
import { Main } from "../components/layout";

export default function KeepyUppy() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => {
      const container = containerRef.current;
      if (!container) return;
      const iframe = container.querySelector("iframe");
      if (!iframe) return;

      const maxHeight = window.innerHeight * 0.9;
      const width = Math.min(maxHeight * (9 / 16), window.innerWidth * 0.95);
      const height = width * (16 / 9);

      iframe.style.width = `${width}px`;
      iframe.style.height = `${height}px`;
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <Head>
        <title>Keepy Uppy - benzotti.me</title>
        <meta name="description" content="Keepy Uppy - a balloon tapping game" />
      </Head>
      <div className="flex flex-col items-center justify-center min-h-screen bg-black">
        <h1 className="text-green-500 font-body text-xl mb-4">
          → Keepy Uppy <span className="text-sm text-green-700">v1.0</span>
        </h1>
        <div ref={containerRef} className="flex items-center justify-center">
          <iframe
            src="/games/keepy-uppy/index.html"
            style={{ border: "none" }}
            allow="autoplay; fullscreen"
            allowFullScreen
          />
        </div>
        <Link href="/">
          <a className="text-green-500 font-body text-sm mt-4 hover:underline">
            ← back
          </a>
        </Link>
      </div>
    </>
  );
}

KeepyUppy.getLayout = function getLayout(page: ReactElement) {
  return <Main>{page}</Main>;
};
