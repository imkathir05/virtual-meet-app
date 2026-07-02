"use client";

import { LocalUserChoices } from "@livekit/components-core";
import { LiveKitRoom } from "@livekit/components-react";
import { useCallback, useRef, useState } from "react";
import ZoomMeetingRoom from "./zoom/ZoomMeetingRoom";
import ZoomPreJoin from "./zoom/ZoomPreJoin";

type VideoRoomProps = {
  meetingId: number;
  token: string;
  serverUrl: string;
  userName: string;
  meetingTitle: string;
  roomCode: string;
  onLeave: () => void;
};

function choicesKey(meetingId: number) {
  return `meeting_choices_${meetingId}`;
}

export default function VideoRoom({
  meetingId,
  token,
  serverUrl,
  userName,
  meetingTitle,
  roomCode,
  onLeave,
}: VideoRoomProps) {
  const leavingIntentionally = useRef(false);
  const [choices, setChoices] = useState<LocalUserChoices | null>(() => {
    if (typeof window === "undefined") return null;
    const saved = sessionStorage.getItem(choicesKey(meetingId));
    if (!saved) return null;
    try {
      return JSON.parse(saved) as LocalUserChoices;
    } catch {
      return null;
    }
  });

  const clearMeetingSession = useCallback(() => {
    sessionStorage.removeItem(choicesKey(meetingId));
  }, [meetingId]);

  const handleExplicitLeave = useCallback(() => {
    leavingIntentionally.current = true;
    clearMeetingSession();
    onLeave();
  }, [clearMeetingSession, onLeave]);

  const handleJoin = useCallback(
    (userChoices: LocalUserChoices) => {
      sessionStorage.setItem(choicesKey(meetingId), JSON.stringify(userChoices));
      setChoices(userChoices);
    },
    [meetingId]
  );

  const handleDisconnected = useCallback(() => {
    if (leavingIntentionally.current) {
      clearMeetingSession();
      onLeave();
    }
  }, [clearMeetingSession, onLeave]);

  const handleRequestLeave = useCallback(() => {
    leavingIntentionally.current = true;
  }, []);

  if (!choices) {
    return (
      <ZoomPreJoin
        userName={userName}
        meetingTitle={meetingTitle}
        roomCode={roomCode}
        onCancel={handleExplicitLeave}
        onJoin={handleJoin}
      />
    );
  }

  return (
    <LiveKitRoom
      token={token}
      serverUrl={serverUrl}
      connect
      audio={choices.audioEnabled}
      video={choices.videoEnabled}
      onDisconnected={handleDisconnected}
      className="h-screen"
    >
      <ZoomMeetingRoom
        meetingTitle={meetingTitle}
        roomCode={roomCode}
        onRequestLeave={handleRequestLeave}
      />
    </LiveKitRoom>
  );
}
