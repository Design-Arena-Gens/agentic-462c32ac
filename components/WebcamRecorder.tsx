"use client";

import React from "react";

export default function WebcamRecorder() {
  const videoRef = React.useRef<HTMLVideoElement | null>(null);
  const [mediaStream, setMediaStream] = React.useState<MediaStream | null>(null);
  const [mediaRecorder, setMediaRecorder] = React.useState<MediaRecorder | null>(null);
  const [recording, setRecording] = React.useState(false);
  const [recordedUrl, setRecordedUrl] = React.useState<string>("");
  const chunksRef = React.useRef<Blob[]>([]);
  const [mimeType, setMimeType] = React.useState<string>("");

  React.useEffect(() => {
    return () => {
      if (recordedUrl) URL.revokeObjectURL(recordedUrl);
      mediaStream?.getTracks().forEach((t) => t.stop());
    };
  }, [mediaStream, recordedUrl]);

  async function ensureStream() {
    if (mediaStream) return mediaStream;
    const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
    setMediaStream(stream);
    return stream;
  }

  async function start() {
    const stream = await ensureStream();
    if (videoRef.current) {
      videoRef.current.srcObject = stream;
      await videoRef.current.play();
    }
    const preferredTypes = [
      "video/webm;codecs=vp9,opus",
      "video/webm;codecs=vp8,opus",
      "video/webm",
      "video/mp4;codecs=h264,aac",
    ];
    const supported = preferredTypes.find((t) => MediaRecorder.isTypeSupported(t));
    const type = supported || "video/webm";
    const recorder = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 4_000_000, audioBitsPerSecond: 128_000 });
    setMimeType(type);
    chunksRef.current = [];
    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunksRef.current.push(e.data);
    };
    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type });
      const url = URL.createObjectURL(blob);
      if (recordedUrl) URL.revokeObjectURL(recordedUrl);
      setRecordedUrl(url);
    };
    recorder.start();
    setMediaRecorder(recorder);
    setRecording(true);
  }

  function stop() {
    mediaRecorder?.stop();
    setRecording(false);
  }

  function download() {
    if (!recordedUrl) return;
    const a = document.createElement("a");
    a.href = recordedUrl;
    a.download = `recording-${Date.now()}.${mimeType.includes("mp4") ? "mp4" : "webm"}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  return (
    <div className="stack">
      <div className="grid">
        <div className="span-6 stack">
          <div className="video-wrapper">
            <video ref={videoRef} autoPlay muted playsInline />
          </div>
          <div className="row">
            <button onClick={start} disabled={recording}>Start</button>
            <button onClick={stop} disabled={!recording}>Stop</button>
            <button onClick={download} disabled={!recordedUrl}>Download</button>
          </div>
          <div className="row">
            <span className="badge">Format</span>
            <code>{mimeType || "auto"}</code>
          </div>
        </div>
        <div className="span-6 stack">
          <div className="video-wrapper">
            {recordedUrl ? (
              <video src={recordedUrl} controls playsInline preload="metadata" />
            ) : (
              <div style={{ display: "grid", placeItems: "center", color: "#888" }}>No recording yet</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
