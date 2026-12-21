"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { Pencil } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type Props = {
  onUpdated?: (user: { name: string; image: string | null }) => void;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  showTrigger?: boolean;
};

export default function EditProfileDialog({
  onUpdated,
  open: openProp,
  onOpenChange: onOpenChangeProp,
  showTrigger = true,
}: Props) {
  const { update } = useSession();
  const [internalOpen, setInternalOpen] = useState(false);
  const open = openProp ?? internalOpen;

  const [loading, setLoading] = useState(false);

  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [hasPassword, setHasPassword] = useState(false);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState(false);

  const handleOpenChange = (next: boolean) => {
    if (onOpenChangeProp) {
      onOpenChangeProp(next);
    } else {
      setInternalOpen(next);
    }
  };

  // Runs whenever the dialog opens, whether triggered internally
  // (its own DialogTrigger) or externally (a controlled `open` prop).
  useEffect(() => {
    if (!open) return;

    let cancelled = false;

    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing the form with fresh server data each time the dialog opens
    setLoading(true);
    setError("");
    setPasswordError("");
    setPasswordSuccess(false);
    setCurrentPassword("");
    setNewPassword("");

    fetch("/api/user/profile")
      .then((res) => res.json())
      .then((json) => {
        if (cancelled) return;

        if (json.success) {
          setName(json.user.name || "");
          setImage(json.user.image || "");
          setHasPassword(!!json.user.hasPassword);
        } else {
          setError(json.error || "Failed to load profile");
        }
      })
      .catch(() => {
        if (!cancelled) setError("Failed to load profile");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [open]);

  const handleSave = async () => {
    setSaving(true);
    setError("");

    try {
      const res = await fetch("/api/user/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, image }),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to update profile");
      }

      await update({ name: json.user.name, image: json.user.image });
      onUpdated?.({ name: json.user.name, image: json.user.image });
      handleOpenChange(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async () => {
    setPasswordError("");
    setPasswordSuccess(false);

    if (newPassword.length < 8) {
      setPasswordError("New password must be at least 8 characters");
      return;
    }

    setPasswordSaving(true);

    try {
      const res = await fetch("/api/user/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to update password");
      }

      setCurrentPassword("");
      setNewPassword("");
      setPasswordSuccess(true);
    } catch (err) {
      setPasswordError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setPasswordSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {showTrigger && (
        <DialogTrigger className="flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 font-semibold text-gray-300 transition hover:bg-white/5">
          <Pencil className="h-4 w-4" />
          Edit Profile
        </DialogTrigger>
      )}

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Profile</DialogTitle>
          <DialogDescription>
            Update how your name and photo appear across K in Tech.
          </DialogDescription>
        </DialogHeader>

        {loading ? (
          <div className="py-8 text-center text-sm text-muted-foreground">
            Loading...
          </div>
        ) : (
          <>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={
                    image ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(
                      name || "U"
                    )}&background=111827&color=ffffff`
                  }
                  alt="Avatar preview"
                  className="h-16 w-16 rounded-full border border-white/10 object-cover"
                />

                <div className="flex-1 space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">
                    Avatar URL
                  </label>
                  <input
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    placeholder="https://..."
                    className="w-full rounded-lg border border-white/10 bg-black/40 p-2 text-sm text-white outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">
                  Name
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-black/40 p-2 text-sm text-white outline-none focus:border-indigo-500"
                />
              </div>

              {error && <p className="text-sm text-red-400">{error}</p>}
            </div>

            <DialogFooter>
              <button
                onClick={handleSave}
                disabled={saving}
                className="w-full rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 px-4 py-2 text-sm font-semibold text-white transition disabled:opacity-60 sm:w-auto"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </DialogFooter>

            {hasPassword && (
              <div className="mt-2 space-y-3 border-t border-white/10 pt-6">
                <h3 className="text-sm font-semibold text-white">
                  Change Password
                </h3>

                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Current password"
                  className="w-full rounded-lg border border-white/10 bg-black/40 p-2 text-sm text-white outline-none focus:border-indigo-500"
                />

                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="New password (min 8 characters)"
                  className="w-full rounded-lg border border-white/10 bg-black/40 p-2 text-sm text-white outline-none focus:border-indigo-500"
                />

                {passwordError && (
                  <p className="text-sm text-red-400">{passwordError}</p>
                )}
                {passwordSuccess && (
                  <p className="text-sm text-green-400">
                    Password updated successfully
                  </p>
                )}

                <button
                  onClick={handlePasswordChange}
                  disabled={passwordSaving}
                  className="rounded-xl border border-white/10 px-4 py-2 text-sm text-gray-300 transition hover:bg-white/5 disabled:opacity-60"
                >
                  {passwordSaving ? "Updating..." : "Update Password"}
                </button>
              </div>
            )}
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
