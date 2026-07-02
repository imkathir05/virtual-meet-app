"use client";

import { LocalUserChoices } from "@livekit/components-core";
import { usePreviewTracks } from "@livekit/components-react";
import { LocalVideoTrack, Track } from "livekit-client";
import { useEffect, useRef, useState } from "react";
import { ZoomLogo } from "./ZoomLogo";
import { MicIcon, MicOffIcon, VideoIcon, VideoOffIcon } from "./icons";

type ZoomPreJoinProps = {
  userName: string;
  meetingTitle: string;
  roomCode: string;
  onJoin: (choices: LocalUserChoices) => void;
  onCancel: () => void;
};

export default function ZoomPreJoin({
  userName,
  meetingTitle,
  roomCode,
  onJoin,
  onCancel,
}: ZoomPreJoinProps) {
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [videoEnabled, setVideoEnabled] = useState(true);
  const [username, setUsername] = useState(userName);
  const videoRef = useRef<HTMLVideoElement>(null);

  const tracks = usePreviewTracks(
    { audio: audioEnabled, video: videoEnabled },
    (err) => console.error(err)
  );

  const videoTrack = tracks?.find(
    (t): t is LocalVideoTrack => t.kind === Track.Kind.Video
  );

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !videoTrack) return;
    videoTrack.attach(el);
    return () => {
      videoTrack.detach(el);
    };
  }, [videoTrack]);

  useEffect(() => {
    return () => {
      tracks?.forEach((track) => track.stop());
    };
  }, [tracks]);

  function handleJoin() {
    if (!username.trim()) return;
    onJoin({
      username: username.trim(),
      audioEnabled,
      videoEnabled,
      audioDeviceId: "",
      videoDeviceId: "",
    });
  }

  return (
    <div className="flex min-h-[100dvh] flex-col bg-[#f5f5f5]">
      <header className="flex items-center gap-3 border-b border-[#e5e5e5] bg-white px-4 py-3 sm:px-6 sm:py-4">
        <ZoomLogo className="h-8 w-8 sm:h-8 sm:w-8" />
        <span className="text-base font-semibold text-[#232333] sm:text-lg">Zoom</span>
      </header>

      <div className="flex flex-1 flex-col px-4 py-4 sm:items-center sm:justify-center sm:p-6">
        <div className="w-full max-w-4xl sm:rounded-xl sm:bg-white sm:p-8 sm:shadow-sm">
          <h1 className="text-center text-xl font-semibold text-[#232333] sm:text-2xl">
            {meetingTitle}
          </h1>
          <p className="mt-1 text-center text-xs text-[#747487] sm:text-sm">
            Meeting ID: {roomCode}
          </p>

          <div className="mt-5 flex flex-col gap-5 sm:mt-8 sm:gap-8 md:grid md:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#242424] sm:aspect-video sm:rounded-lg">
              {videoEnabled ? (
                <video
                  ref={videoRef}
                  className="h-full w-full -scale-x-100 object-cover"
                  autoPlay
                  playsInline
                  muted
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#0E72ED] text-2xl font-semibold text-white sm:h-24 sm:w-24 sm:text-3xl">
                    {username.charAt(0).toUpperCase()}
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col justify-center">
              <label className="mb-4 block">
                <span className="mb-1 block text-sm font-medium text-[#232333]">
                  Your name
                </span>
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full rounded-md border border-[#ced4da] px-3 py-3 text-base text-[#232333] outline-none focus:border-[#0E72ED] focus:ring-2 focus:ring-[#0E72ED]/20"
                />
              </label>

              <div className="mb-5 grid grid-cols-2 gap-3 sm:mb-6">
                <button
                  type="button"
                  onClick={() => setAudioEnabled((v) => !v)}
                  className={`flex flex-col items-center gap-2 rounded-lg border px-3 py-3 text-sm ${
                    audioEnabled
                      ? "border-[#ced4da] text-[#232333] active:bg-[#f5f5f5]"
                      : "border-red-300 bg-red-50 text-red-600"
                  }`}
                >
                  {audioEnabled ? <MicIcon /> : <MicOffIcon />}
                  {audioEnabled ? "Mute" : "Unmute"}
                </button>
                <button
                  type="button"
                  onClick={() => setVideoEnabled((v) => !v)}
                  className={`flex flex-col items-center gap-2 rounded-lg border px-3 py-3 text-sm ${
                    videoEnabled
                      ? "border-[#ced4da] text-[#232333] active:bg-[#f5f5f5]"
                      : "border-red-300 bg-red-50 text-red-600"
                  }`}
                >
                  {videoEnabled ? <VideoIcon /> : <VideoOffIcon />}
                  {videoEnabled ? "Stop Video" : "Start Video"}
                </button>
              </div>

              <div className="hidden gap-3 sm:flex">
                <button
                  type="button"
                  onClick={onCancel}
                  className="flex-1 rounded-md border border-[#ced4da] py-3 font-medium text-[#232333] hover:bg-[#f5f5f5]"
                >
                  Back
                </button>
                <button
                  type="button"
                  disabled={!username.trim()}
                  onClick={handleJoin}
                  className="flex-1 rounded-md bg-[#0E72ED] py-3 font-medium text-white hover:bg-[#0c63d4] disabled:opacity-50"
                >
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="sticky bottom-0 border-t border-[#e5e5e5] bg-white p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:hidden">
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-md border border-[#ced4da] py-3.5 font-medium text-[#232333] active:bg-[#f5f5f5]"
          >
            Back
          </button>
          <button
            type="button"
            disabled={!username.trim()}
            onClick={handleJoin}
            className="flex-1 rounded-md bg-[#0E72ED] py-3.5 font-semibold text-white active:bg-[#0c63d4] disabled:opacity-50"
          >
            Join
          </button>
        </div>
      </div>
    </div>
  );
}
