"use client";

import { useEffect } from "react";
import { initPvk } from "./pvk-script";
import { bodyHtml } from "./body-content";

export default function Home() {
  useEffect(() => {
    initPvk();
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: bodyHtml }} />;
}
