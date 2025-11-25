"use client";

import { useCurrentUser } from "@/hooks/useCurrentUser";

export default function Home() {
  const { user, loading } = useCurrentUser();

  if (loading) return <p>Loading...</p>;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <h1>Welcome to Snipr</h1>
      <p>
        Hi {user?.firstName} {user?.lastName} ({user?.initials})
      </p>
    </div>
  );
}
