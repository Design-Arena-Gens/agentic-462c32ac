"use client";

import React from "react";

export default function VideoPlayer() {
  const [sourceUrl, setSourceUrl] = React.useState<string>("");
  const [objectUrl, setObjectUrl] = React.useState<string>("");
  const [autoPlay, setAutoPlay] = React.useState<boolean>(true);
  const [muted, setMuted] = React.useState<boolean>(false);
  const [loop, setLoop] = React.useState<boolean>(false);
  const videoRef = React.useRef<HTMLVideoElement | null>(null);

  React.useEffect(() => {
    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [objectUrl]);

  function handleFile(file: File) {
    if (!file.type.startsWith("video/")) return;
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    const url = URL.createObjectURL(file);
    setObjectUrl(url);
    setSourceUrl("");
  }

  function onDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  }

  function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }

  function onPaste(e: React.ClipboardEvent<HTMLInputElement>) {
    const text = e.clipboardData.getData("text");
    if (text) setSourceUrl(text.trim());
  }

  const src = objectUrl || sourceUrl;

  return (
    <div className="stack">
      <div className="grid">
        <div className="span-6 stack">
          <label className="stack">
            <span>Video URL</span>
            <input
              type="url"
              placeholder="https://example.com/video.mp4"
              value={sourceUrl}
              onChange={(e) => setSourceUrl(e.target.value)}
              onPaste={onPaste}
            />
          </label>
          <label className="stack">
            <span>Upload file</span>
            <input type="file" accept="video/*" onChange={onPick} />
          </label>
          <div
            className="dropzone"
            onDragOver={(e) => e.preventDefault()}
            onDrop={onDrop}
          >
            Drag and drop a video file here
          </div>
          <div className="row" style={{ flexWrap: "wrap" }}>
            <label className="row"><input type="checkbox" checked={autoPlay} onChange={(e) => setAutoPlay(e.target.checked)} /> Autoplay</label>
            <label className="row"><input type="checkbox" checked={muted} onChange={(e) => setMuted(e.target.checked)} /> Muted</label>
            <label className="row"><input type="checkbox" checked={loop} onChange={(e) => setLoop(e.target.checked)} /> Loop</label>
            <button onClick={() => videoRef.current?.requestFullscreen()}>Fullscreen</button>
          </div>
        </div>
        <div className="span-6 stack">
          <div className="video-wrapper">
            {src ? (
              <video
                ref={videoRef}
                src={src}
                controls
                autoPlay={autoPlay}
                muted={muted}
                loop={loop}
                playsInline
                preload="metadata"
              />
            ) : (
              <div style={{ display: "grid", placeItems: "center", color: "#888" }}>No video selected</div>
            )}
          </div>
          <div className="row">
            <span className="badge">MIME</span>
            <code>{videoRef.current?.currentSrc ? videoRef.current?.currentSrc.split(".").pop() : "?"}</code>
          </div>
        </div>
      </div>
    </div>
  );
}
