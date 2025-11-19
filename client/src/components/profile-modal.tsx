import { useEffect, useRef, useState } from "react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Edit, X } from "lucide-react";

export default function ProfileModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [profile, setProfile] = useState<any>({});
  const fileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem("jobSeekerProfile");
    if (raw) setProfile(JSON.parse(raw));
    else setProfile({});
  }, [open]);

  function save() {
    localStorage.setItem("jobSeekerProfile", JSON.stringify(profile));
    // trigger storage event in same tab for listeners
    window.dispatchEvent(new StorageEvent("storage", { key: "jobSeekerProfile", newValue: JSON.stringify(profile) }));
    onClose();
  }

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      setProfile((p: any) => ({ ...p, photo: reader.result }));
    };
    reader.readAsDataURL(f);
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative z-10 w-full max-w-4xl rounded-lg bg-white p-6 shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Profile</h3>
          <button className="p-1" onClick={onClose}><X className="h-5 w-5" /></button>
        </div>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-4">
            <div className="flex flex-col items-center">
              <div className="relative">
                <Avatar>
                  {profile?.photo ? (
                    <AvatarImage src={profile.photo} alt="profile photo" />
                  ) : (
                    <AvatarFallback>{(profile?.name || "").split(" ").map((s:string)=>s[0]).join("").toUpperCase() || "JS"}</AvatarFallback>
                  )}
                </Avatar>
                <button onClick={() => fileRef.current?.click()} className="absolute -bottom-2 right-0 rounded-full bg-primary p-1 text-white">
                  <Edit className="h-4 w-4" />
                </button>
              </div>
              <input ref={fileRef} type="file" accept="image/*" onChange={onFile} className="hidden" />

              <div className="mt-4 w-full">
                <Button onClick={() => fileRef.current?.click()} className="w-full">Upload Photo</Button>
              </div>
            </div>
          </div>

          <div className="col-span-8">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm">Name</label>
                <Input value={profile?.name || ""} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
              </div>
              <div>
                <label className="text-sm">Age</label>
                <Input value={profile?.age || ""} onChange={(e) => setProfile({ ...profile, age: e.target.value })} />
              </div>
              <div className="col-span-2">
                <label className="text-sm">Qualification</label>
                <Input value={profile?.qualification || ""} onChange={(e) => setProfile({ ...profile, qualification: e.target.value })} />
              </div>
              <div className="col-span-2">
                <label className="text-sm">About</label>
                <Textarea value={profile?.about || ""} onChange={(e) => setProfile({ ...profile, about: e.target.value })} />
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <Button onClick={save}>Save</Button>
              <Button variant="ghost" onClick={onClose}>Cancel</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
