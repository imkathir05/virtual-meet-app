"use client";

import dynamic from "next/dynamic";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api, Meeting, User } from "@/lib/api";
import { isLoggedIn } from "@/lib/auth";

const VideoRoom = dynamic(() => import("@/components/VideoRoom"), {
  ssr: false,
  loading: () => (
    <div className="flex h-screen items-center justify-center bg-[#1a1a1a] text-white/60">
      Connecting to meeting...
    </div>
  ),
});

type SessionData = {
  token: string;
  url: string;
};

export default function MeetingPage() {
  const router = useRouter();
  const params = useParams();
  const meetingId = Number(params.id);
  const [session, setSession] = useState<SessionData | null>(null);
  const [meeting, setMeeting] = useState<Meeting | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isLoggedIn()) {
      router.replace("/login");
      return;
    }

    if (!meetingId) {
      setError("Invalid meeting.");
      return;
    }

    const cachedSession = sessionStorage.getItem(`meeting_session_${meetingId}`);
    if (cachedSession) {
      setSession(JSON.parse(cachedSession) as SessionData);
      sessionStorage.removeItem(`meeting_session_${meetingId}`);
    }

    async function load() {
      try {
        const [meetingData, userData] = await Promise.all([
          api.getMeeting(meetingId),
          api.me(),
        ]);
        setMeeting(meetingData);
        setUser(userData);

        if (!cachedSession) {
          const response = await api.joinMeeting(meetingId);
          setSession({ token: response.token, url: response.url });
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to join meeting");
      }
    }

    load();
  }, [meetingId, router]);

  if (error) {
    return (
      <main className="flex h-screen flex-col items-center justify-center gap-4 bg-[#f5f5f5] px-6 text-center">
        <p className="text-red-600">{error}</p>
        <button
          onClick={() => router.push("/dashboard")}
          className="rounded-md bg-[#0E72ED] px-4 py-2 text-sm text-white hover:bg-[#0c63d4]"
        >
          Back to Home
        </button>
      </main>
    );
  }

  if (!session || !meeting || !user) {
    return (
      <main className="flex h-screen items-center justify-center bg-[#f5f5f5] text-[#747487]">
        Preparing your meeting...
      </main>
    );
  }

  return (
    <VideoRoom
      meetingId={meetingId}
      token={session.token}
      serverUrl={session.url}
      userName={user.display_name || user.username}
      meetingTitle={meeting.title}
      roomCode={meeting.room_name}
      onLeave={() => router.push("/dashboard")}
    />
  );
}
