import React from "react";
import VideoPlayer from "@/components/VideoPlayer";
import WebcamRecorder from "@/components/WebcamRecorder";

export default function Page() {
  const [tab, setTab] = React.useState<"play" | "record">("play");
  return (
    <div className="stack">
      <div className="tabs" role="tablist" aria-label="Video tools">
        <button
          role="tab"
          aria-selected={tab === "play"}
          className="tab"
          onClick={() => setTab("play")}
        >
          Play video
        </button>
        <button
          role="tab"
          aria-selected={tab === "record"}
          className="tab"
          onClick={() => setTab("record")}
        >
          Record webcam
        </button>
      </div>

      <div className="card">
        {tab === "play" ? <VideoPlayer /> : <WebcamRecorder />}
      </div>

      <div className="grid">
        <div className="span-6 card stack">
          <h3>Supported sources</h3>
          <ul>
            <li>Upload local files: mp4, webm, mov (browser supported)</li>
            <li>Direct URLs to video files with CORS enabled</li>
          </ul>
        </div>
        <div className="span-6 card stack">
          <h3>Tips</h3>
          <ul>
            <li>Use WebM for best compatibility with recording</li>
            <li className="row"><span className="badge">Privacy</span>All processing happens in your browser</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
