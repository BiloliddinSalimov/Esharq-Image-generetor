import { forwardRef } from "react";
import type { UnsplashImage } from "@/types/image";
import { proxyImage } from "@/lib/proxyImage";

interface Props {
  image: UnsplashImage;
  text: string;
  index: number;
  total: number;
}

export const SlideCard = forwardRef<HTMLDivElement, Props>(function SlideCard(
  { image, text, index, total },
  ref
) {
  return (
    <div
      ref={ref}
      style={{
        width: 320,
        height: 320,
        backgroundColor: "#000",
        position: "relative",
        overflow: "hidden",
        borderRadius: 16,
        fontFamily:
          "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
      }}
    >
      {/* Background image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={proxyImage(image.urlRegular)}
        alt=""
        crossOrigin="anonymous"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.4,
        }}
      />

      {/* Dark gradient overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.35) 40%, rgba(0,0,0,0.75) 100%)",
        }}
      />

      {/* Header: avatar + name + handle + X logo */}
      <div
        style={{
          position: "absolute",
          top: 14,
          left: 14,
          right: 14,
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: "#27DFE9",
            color: "#000",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 16,
            fontWeight: 800,
            flexShrink: 0,
          }}
        >
          E
        </div>
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
          <span style={{ color: "#fff", fontSize: 13, fontWeight: 700 }}>Esharq</span>
          <span style={{ color: "#a8a8a8", fontSize: 11 }}>@esharqofficial</span>
        </div>
        <div style={{ marginLeft: "auto" }}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="#fff"
          >
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </div>
      </div>

      {/* Center text */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "56px 22px 40px",
        }}
      >
        <p
          style={{
            color: "#fff",
            fontSize: 17,
            fontWeight: 700,
            lineHeight: 1.35,
            textAlign: "center",
            textShadow: "0 2px 10px rgba(0,0,0,0.5)",
            margin: 0,
            whiteSpace: "pre-wrap",
          }}
        >
          {text}
        </p>
      </div>

      {/* Counter */}
      <div
        style={{
          position: "absolute",
          bottom: 10,
          right: 14,
          color: "#cfcfcf",
          fontSize: 11,
          fontWeight: 600,
          background: "rgba(0,0,0,0.5)",
          padding: "3px 8px",
          borderRadius: 999,
        }}
      >
        {index}/{total}
      </div>
    </div>
  );
});
