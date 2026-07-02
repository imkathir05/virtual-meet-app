"use client";

import "@livekit/components-styles/themes/default";
import "@livekit/components-styles/components";
import "@livekit/components-styles/prefabs";
import {
  Chat,
  GridLayout,
  ParticipantTile,
  RoomAudioRenderer,
  useDisconnectButton,
  useParticipants,
  useTrackToggle,
  useTracks,
} from "@livekit/components-react";
import { Track } from "livekit-client";
import { useEffect, useState } from "react";
import {
  ChatIcon,
  CopyIcon,
  MicIcon,
  MicOffIcon,
  MoreIcon,
  ShareIcon,
  ShieldIcon,
  UsersIcon,
  VideoIcon,
  VideoOffIcon,
} from "./icons";

type Sidebar = "none" | "chat" | "participants";

type ZoomMeetingRoomProps = {
  meetingTitle: string;
  roomCode: string;
  onRequestLeave: () => void;
};

function MeetingTimer() {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const id = setInterval(() => {
      setElapsed(Math.floor((Date.now() - start) / 1000));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const hrs = Math.floor(elapsed / 3600);
  const mins = Math.floor((elapsed % 3600) / 60)
    .toString()
    .padStart(2, "0");
  const secs = (elapsed % 60).toString().padStart(2, "0");

  if (hrs > 0) {
    return (
      <span className="font-medium text-[#23d959]">
        {hrs}:{mins}:{secs}
      </span>
    );
  }

  return <span className="font-medium text-[#23d959]">{mins}:{secs}</span>;
}

function ToolbarButton({
  label,
  shortLabel,
  active,
  muted,
  badge,
  onClick,
  children,
  buttonProps,
  mobileOnly,
  desktopOnly,
}: {
  label: string;
  shortLabel?: string;
  active?: boolean;
  muted?: boolean;
  badge?: number;
  onClick?: () => void;
  children: React.ReactNode;
  buttonProps?: React.ButtonHTMLAttributes<HTMLButtonElement>;
  mobileOnly?: boolean;
  desktopOnly?: boolean;
}) {
  const visibility = mobileOnly
    ? "flex sm:hidden"
    : desktopOnly
      ? "hidden sm:flex"
      : "flex";

  return (
    <button
      type="button"
      {...buttonProps}
      onClick={onClick ?? buttonProps?.onClick}
      aria-label={label}
      className={`${visibility} zoom-toolbar-btn group relative shrink-0 flex-col items-center gap-0.5 border-0 bg-transparent px-1.5 py-1 text-white sm:min-w-[64px] sm:gap-1 sm:px-2 ${buttonProps?.className ?? ""}`}
    >
      <span
        className={`relative flex h-11 w-11 items-center justify-center rounded-lg transition sm:h-10 sm:w-10 sm:rounded-md ${
          muted
            ? "bg-[#e8173d] hover:bg-[#c91435]"
            : active
              ? "bg-[#0e72ed]"
              : "bg-transparent hover:bg-white/10"
        }`}
      >
        {children}
        {badge !== undefined && badge > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#0e72ed] px-1 text-[10px] font-semibold">
            {badge}
          </span>
        )}
      </span>
      <span className="hidden max-w-[72px] truncate text-[11px] text-white/90 sm:block">
        {label}
      </span>
      <span className="max-w-[52px] truncate text-[10px] text-white/80 sm:hidden">
        {shortLabel ?? label.split(" ")[0]}
      </span>
    </button>
  );
}

export default function ZoomMeetingRoom({
  meetingTitle,
  roomCode,
  onRequestLeave,
}: ZoomMeetingRoomProps) {
  const [sidebar, setSidebar] = useState<Sidebar>("none");
  const [copied, setCopied] = useState(false);
  const participants = useParticipants();

  const mic = useTrackToggle({ source: Track.Source.Microphone });
  const camera = useTrackToggle({ source: Track.Source.Camera });
  const screen = useTrackToggle({ source: Track.Source.ScreenShare });
  const disconnect = useDisconnectButton({
    onClick: () => onRequestLeave(),
  });

  const tracks = useTracks(
    [
      { source: Track.Source.Camera, withPlaceholder: true },
      { source: Track.Source.ScreenShare, withPlaceholder: false },
    ],
    { onlySubscribed: false }
  );

  function copyMeetingId() {
    navigator.clipboard.writeText(roomCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function toggleSidebar(panel: Sidebar) {
    setSidebar((current) => (current === panel ? "none" : panel));
  }

  const formattedId =
    roomCode.length > 6
      ? `${roomCode.slice(0, 3)} ${roomCode.slice(3, 6)} ${roomCode.slice(6)}`
      : roomCode;

  const sidebarOpen = sidebar !== "none";

  return (
    <div
      className="zoom-meeting relative flex h-[100dvh] flex-col overflow-hidden bg-black"
      data-lk-theme="default"
    >
      <div className="relative min-h-0 flex-1">
        <div className="absolute inset-0 bg-black p-1 sm:p-1.5 md:p-2">
          <GridLayout tracks={tracks} className="zoom-grid h-full w-full">
            <ParticipantTile className="zoom-tile" />
          </GridLayout>
        </div>

        {!sidebarOpen && (
          <div className="pointer-events-none absolute left-0 right-0 top-0 z-20 flex justify-center px-2 pt-[max(0.5rem,env(safe-area-inset-top))] sm:p-3">
            <div className="pointer-events-auto flex max-w-[96vw] flex-wrap items-center justify-center gap-1.5 rounded-lg bg-black/55 px-2.5 py-1.5 text-xs text-white backdrop-blur-md sm:max-w-[90vw] sm:gap-2 sm:px-4 sm:py-2 sm:text-sm">
              <span className="flex items-center gap-1 text-[#23d959]">
                <ShieldIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                <span className="hidden sm:inline">Encrypted</span>
              </span>
              <span className="hidden text-white/30 sm:inline">|</span>
              <span className="max-w-[100px] truncate font-medium sm:max-w-[240px]">
                {meetingTitle}
              </span>
              <span className="text-white/30">|</span>
              <MeetingTimer />
              <button
                type="button"
                onClick={copyMeetingId}
                className="flex items-center gap-1 rounded px-1.5 py-0.5 text-white/80 hover:bg-white/10"
                title="Copy meeting ID"
              >
                <span className="hidden font-mono text-[10px] sm:inline sm:text-xs">
                  {formattedId}
                </span>
                <CopyIcon className="h-3.5 w-3.5" />
                {copied && <span className="text-[10px] text-[#23d959] sm:text-xs">Copied</span>}
              </button>
            </div>
          </div>
        )}

        {sidebarOpen && (
          <aside className="zoom-sidebar fixed inset-0 z-40 flex flex-col bg-[#1a1a1a] sm:absolute sm:inset-y-0 sm:left-auto sm:right-0 sm:w-[360px] sm:border-l sm:border-white/10 sm:shadow-2xl">
            <div className="flex h-12 shrink-0 items-center justify-between border-b border-white/10 px-4 pt-[env(safe-area-inset-top)] sm:pt-0">
              <h3 className="text-[15px] font-semibold text-white">
                {sidebar === "chat" ? "Meeting Chat" : "Participants"}
              </h3>
              <div className="flex items-center gap-3">
                {sidebar === "participants" && (
                  <span className="text-sm text-white/50">{participants.length}</span>
                )}
                <button
                  type="button"
                  onClick={() => setSidebar("none")}
                  className="flex h-10 w-10 items-center justify-center rounded-md text-lg text-white/60 hover:bg-white/10 hover:text-white"
                  aria-label="Close panel"
                >
                  ✕
                </button>
              </div>
            </div>

            {sidebar === "chat" ? (
              <div className="zoom-chat flex min-h-0 flex-1 flex-col" data-lk-theme="default">
                <Chat />
              </div>
            ) : (
              <ul className="flex-1 overflow-y-auto p-2 pb-[env(safe-area-inset-bottom)]">
                {participants.map((p) => (
                  <li
                    key={p.identity}
                    className="mb-1 flex items-center gap-3 rounded-lg px-3 py-3 active:bg-white/5"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0e72ed] text-sm font-semibold text-white">
                      {(p.name || p.identity).charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-white">
                        {p.name || p.identity}
                        {p.isLocal && (
                          <span className="ml-1 font-normal text-white/50">(Me)</span>
                        )}
                      </p>
                      <p className="text-xs text-white/40">In meeting</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </aside>
        )}
      </div>

      {!sidebarOpen && (
        <footer className="zoom-toolbar shrink-0 border-t border-black/40 bg-[#1c1c1e] pb-[env(safe-area-inset-bottom)]">
          <div className="flex h-[68px] items-stretch sm:mx-auto sm:h-[72px] sm:max-w-[1200px] sm:px-4">
            <div className="zoom-toolbar-scroll flex min-w-0 flex-1 items-center justify-start gap-0 overflow-x-auto px-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:justify-center sm:gap-1 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
              <ToolbarButton
                label={mic.enabled ? "Mute" : "Unmute"}
                shortLabel={mic.enabled ? "Mute" : "Unmute"}
                muted={!mic.enabled}
                buttonProps={mic.buttonProps}
              >
                {mic.enabled ? (
                  <MicIcon className="h-5 w-5" />
                ) : (
                  <MicOffIcon className="h-5 w-5" />
                )}
              </ToolbarButton>

              <ToolbarButton
                label={camera.enabled ? "Stop Video" : "Start Video"}
                shortLabel={camera.enabled ? "Stop" : "Start"}
                muted={!camera.enabled}
                buttonProps={camera.buttonProps}
              >
                {camera.enabled ? (
                  <VideoIcon className="h-5 w-5" />
                ) : (
                  <VideoOffIcon className="h-5 w-5" />
                )}
              </ToolbarButton>

              <ToolbarButton
                label="Participants"
                shortLabel="People"
                badge={participants.length}
                onClick={() => toggleSidebar("participants")}
              >
                <UsersIcon className="h-5 w-5" />
              </ToolbarButton>

              <ToolbarButton
                label="Chat"
                shortLabel="Chat"
                onClick={() => toggleSidebar("chat")}
              >
                <ChatIcon className="h-5 w-5" />
              </ToolbarButton>

              <ToolbarButton
                label={screen.enabled ? "Stop Share" : "Share Screen"}
                shortLabel="Share"
                active={screen.enabled}
                buttonProps={screen.buttonProps}
                desktopOnly
              >
                <ShareIcon className="h-5 w-5" />
              </ToolbarButton>

              <ToolbarButton label="More" shortLabel="More" desktopOnly>
                <MoreIcon className="h-5 w-5" />
              </ToolbarButton>

              <ToolbarButton
                label="Leave"
                shortLabel="End"
                mobileOnly
                muted
                buttonProps={disconnect.buttonProps}
              >
                <span className="text-xs font-bold">End</span>
              </ToolbarButton>
            </div>

            <div className="hidden shrink-0 items-center border-l border-white/10 pl-3 pr-2 sm:flex sm:pl-6 sm:pr-0">
              <button
                {...disconnect.buttonProps}
                className="rounded-md bg-[#e8173d] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#c91435]"
              >
                End
              </button>
            </div>
          </div>
        </footer>
      )}

      <RoomAudioRenderer />
    </div>
  );
}
