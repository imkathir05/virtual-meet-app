"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { ZoomLogo } from "@/components/zoom/ZoomLogo";
import { JoinIcon, PlusIcon } from "@/components/zoom/icons";
import { api, Meeting, User } from "@/lib/api";
import { isLoggedIn } from "@/lib/auth";

function ActionCard({
  icon,
  label,
  sublabel,
  primary,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  sublabel: string;
  primary?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex flex-col items-center gap-3 rounded-xl p-4 transition hover:bg-[#f5f5f5]"
    >
      <span
        className={`flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-sm transition group-hover:scale-105 ${
          primary ? "bg-[#0E72ED]" : "bg-[#0E72ED]/90"
        }`}
      >
        {icon}
      </span>
      <div className="text-center">
        <p className="font-medium text-[#232333]">{label}</p>
        <p className="text-xs text-[#747487]">{sublabel}</p>
      </div>
    </button>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [showJoin, setShowJoin] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [title, setTitle] = useState("");
  const [roomCode, setRoomCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [joining, setJoining] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      );
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!isLoggedIn()) {
      router.replace("/login");
      return;
    }

    async function load() {
      try {
        const [me, meetingList] = await Promise.all([
          api.me(),
          api.listMeetings(),
        ]);
        setUser(me);
        setMeetings(meetingList);
      } catch {
        router.replace("/login");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [router]);

  async function handleCreate(event: FormEvent) {
    event.preventDefault();
    if (!title.trim()) return;

    setCreating(true);
    setError("");

    try {
      const meeting = await api.createMeeting(title.trim());
      router.push(`/meeting/${meeting.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create meeting");
    } finally {
      setCreating(false);
    }
  }

  async function handleJoinByCode(event: FormEvent) {
    event.preventDefault();
    if (!roomCode.trim()) return;

    setJoining(true);
    setError("");

    try {
      const response = await api.joinByCode(roomCode.trim());
      if (response.meeting) {
        sessionStorage.setItem(
          `meeting_session_${response.meeting.id}`,
          JSON.stringify({
            token: response.token,
            url: response.url,
          })
        );
        router.push(`/meeting/${response.meeting.id}`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Meeting not found");
    } finally {
      setJoining(false);
    }
  }

  function handleLogout() {
    api.logout();
    router.push("/login");
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f5f5f5] text-[#747487]">
        Loading...
      </main>
    );
  }

  return (
    <main className="min-h-[100dvh] bg-[#f5f5f5]">
      <header className="flex items-center justify-between border-b border-[#e5e5e5] bg-white px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2 sm:gap-3">
          <ZoomLogo />
          <span className="text-lg font-semibold text-[#232333] sm:text-xl">Zoom</span>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0E72ED] text-sm font-medium text-white">
            {(user?.display_name || user?.username || "U").charAt(0).toUpperCase()}
          </div>
          <button
            onClick={handleLogout}
            className="text-xs text-[#747487] hover:text-[#232333] sm:text-sm"
          >
            Sign Out
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="text-center">
          <p className="text-4xl font-light text-[#232333] sm:text-5xl">{time}</p>
          <p className="mt-1 text-[#747487]">
            {new Date().toLocaleDateString([], {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-4 sm:mt-10 sm:gap-6">
          <ActionCard
            icon={<PlusIcon />}
            label="New Meeting"
            sublabel="Start an instant meeting"
            primary
            onClick={() => {
              setShowNew(true);
              setShowJoin(false);
            }}
          />
          <ActionCard
            icon={<JoinIcon />}
            label="Join"
            sublabel="Enter a meeting ID"
            onClick={() => {
              setShowJoin(true);
              setShowNew(false);
            }}
          />
        </div>

        {showNew && (
          <form
            onSubmit={handleCreate}
            className="mx-auto mt-8 max-w-md rounded-lg border border-[#e5e5e5] bg-white p-6 shadow-sm"
          >
            <h2 className="font-semibold text-[#232333]">Start a new meeting</h2>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Meeting topic"
              className="mt-4 w-full rounded-md border border-[#ced4da] px-3 py-2.5 outline-none focus:border-[#0E72ED] focus:ring-2 focus:ring-[#0E72ED]/20"
            />
            <div className="mt-4 flex gap-3">
              <button
                type="button"
                onClick={() => setShowNew(false)}
                className="flex-1 rounded-md border border-[#ced4da] py-2.5 text-sm hover:bg-[#f5f5f5]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={creating}
                className="flex-1 rounded-md bg-[#0E72ED] py-2.5 text-sm font-medium text-white hover:bg-[#0c63d4] disabled:opacity-60"
              >
                {creating ? "Starting..." : "Start"}
              </button>
            </div>
          </form>
        )}

        {showJoin && (
          <form
            onSubmit={handleJoinByCode}
            className="mx-auto mt-8 max-w-md rounded-lg border border-[#e5e5e5] bg-white p-6 shadow-sm"
          >
            <h2 className="font-semibold text-[#232333]">Join a meeting</h2>
            <input
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
              placeholder="Meeting ID"
              className="mt-4 w-full rounded-md border border-[#ced4da] px-3 py-2.5 font-mono uppercase tracking-widest outline-none focus:border-[#0E72ED] focus:ring-2 focus:ring-[#0E72ED]/20"
            />
            <div className="mt-4 flex gap-3">
              <button
                type="button"
                onClick={() => setShowJoin(false)}
                className="flex-1 rounded-md border border-[#ced4da] py-2.5 text-sm hover:bg-[#f5f5f5]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={joining}
                className="flex-1 rounded-md bg-[#0E72ED] py-2.5 text-sm font-medium text-white hover:bg-[#0c63d4] disabled:opacity-60"
              >
                {joining ? "Joining..." : "Join"}
              </button>
            </div>
          </form>
        )}

        {error && (
          <p className="mx-auto mt-6 max-w-md rounded-md border border-red-200 bg-red-50 px-4 py-3 text-center text-sm text-red-600">
            {error}
          </p>
        )}

        <section className="mt-14">
          <h2 className="mb-4 text-lg font-semibold text-[#232333]">
            Recent meetings
          </h2>
          {meetings.length === 0 ? (
            <p className="text-[#747487]">No recent meetings</p>
          ) : (
            <div className="space-y-2">
              {meetings.map((meeting) => (
                <div
                  key={meeting.id}
                  className="flex flex-col gap-3 rounded-lg border border-[#e5e5e5] bg-white px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-[#232333]">{meeting.title}</p>
                    <p className="truncate text-sm text-[#747487]">
                      ID: {meeting.room_name} · Host: {meeting.host_name}
                    </p>
                  </div>
                  <Link
                    href={`/meeting/${meeting.id}`}
                    className="w-full rounded-md bg-[#0E72ED] px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-[#0c63d4] sm:w-auto"
                  >
                    Join
                  </Link>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
