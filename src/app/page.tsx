"use client";


import { useState } from "react";
import UrlForm from "@/components/UrlForm";

type CheckResult = {
  status: string;
  url: string;
  overflow_check: {
    has_overflow: boolean;
    scroll_width: number;
    client_width: number;
  };

  broken_images_check: {
  has_broken_images: boolean;
  broken_images: string[];
  image_count: number;
  };
};

export default function Home() {

  const [url, setUrl] =useState<string>("");
  const [result, setResult] = useState<CheckResult | null>(null);

  async function handleCheck() {
    const response = await fetch("/api/check", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({url: url,}),
    });

    const data = await response.json();

    console.log(data);
    setResult(data);
  }
  return (
    <main>
      <h1>Web UI Checker</h1>
      <UrlForm 
        url={url} 
        onUrlChange={setUrl}
        onCheck={handleCheck}
      />
     
      {result && (
  <div>
    <p>{result.overflow_check.has_overflow ? "FAIL" : "PASS"}</p>
    <p>Page Width: {result.overflow_check.scroll_width}px</p>
    <p>Viewport Width: {result.overflow_check.client_width}px</p>
    <p>
      Broken Images:{" "}
      {result.broken_images_check.has_broken_images ? "FAIL" : "PASS"}
    </p>

    <p>
      Images Checked: {result.broken_images_check.image_count}
    </p>
  </div>
)}
    </main>
  );
}