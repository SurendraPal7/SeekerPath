import { useEffect, useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import ProfileModal from "@/components/profile-modal";

export default function Header() {
  const [profile, setProfile] = useState<{ name?: string; photo?: string } | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const load = () => {
      try {
        const raw = localStorage.getItem("jobSeekerProfile");
        if (raw) setProfile(JSON.parse(raw));
        else setProfile(null);
      } catch {
        setProfile(null);
      }
    };

    load();

    const onStorage = (ev: StorageEvent) => {
      if (ev.key === "jobSeekerProfile") load();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const initials = (name?: string) => {
    if (!name) return "JS";
    return name.split(" ").slice(0,2).map(n => n[0]).join("").toUpperCase();
  };

  return (
    <>
      {/* Compact profile-only header: fixed top-right avatar button */}
      <div className="fixed top-3 right-3 z-50">
        <button onClick={() => setOpen(true)} className="flex items-center gap-2">
          <Avatar>
            {profile?.photo ? (
              // eslint-disable-next-line jsx-a11y/img-redundant-alt
              <img src={profile.photo} alt="avatar" className="aspect-square h-full w-full" />
            ) : (
              <AvatarFallback>{initials(profile?.name)}</AvatarFallback>
            )}
          </Avatar>
        </button>
      </div>

      <ProfileModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
