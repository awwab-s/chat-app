"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Loader2 } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

interface ChatDialogueProps {
  open: boolean;
  onClose: () => void;
  onChatCreated: () => void;
}

interface UserType {
  _id: string;
  name: string;
  email: string;
  avatar?: string;
  status?: string;
}

export default function ChatDialogue({
  open,
  onClose,
  onChatCreated,
}: ChatDialogueProps) {
  const [users, setUsers] = useState<UserType[]>([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingUsers, setLoadingUsers] = useState(false);

  useEffect(() => {
    if (open) {
      const fetchUsers = async () => {
        try {
          setLoadingUsers(true);
          const res = await fetch("/api/users");
          if (!res.ok) {
            throw new Error("Failed to fetch users");
          }
          const data = await res.json();
          setUsers(data.users || []);
        } catch (err) {
          console.error(err);
        } finally {
          setLoadingUsers(false);
        }
      };
      fetchUsers();
    }
  }, [open]);

  useEffect(() => {
    if (!search) return;
    setLoadingUsers(true);

    const delay = setTimeout(() => {
      setLoadingUsers(false);
    }, 300); // simulate small loading while typing

    return () => clearTimeout(delay);
  }, [search]);

  const handleCreate = async () => {
    if (!selected) return;
    setLoading(true);

    try {
      const res = await fetch("/api/chats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userIds: [selected], type: "direct" }),
      });

      const data = await res.json();
      if (data.success) {
        onChatCreated();
        onClose();
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = Array.isArray(users)
    ? users.filter((u) => {
        const query = search.toLowerCase();
        return (
          (typeof u.name === "string" &&
            u.name.toLowerCase().includes(query)) ||
          (typeof u.email === "string" && u.email.toLowerCase().includes(query))
        );
      })
    : [];

  // const filteredUsers = 0

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-(--color-text-primary) mb-1">
            Create a new chat
          </DialogTitle>
        </DialogHeader>
        <Input
          placeholder="Search users..."
          value={search}
          disabled={loading}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-(--color-background) border border-(--color-border) text-sm placeholder:text-sm rounded-lg text-(--color-text-primary) focus-visible:ring-1 focus-visible:border-(--color-ring)"
        />

        <ScrollArea className="max-h-[300px] rounded-lg border border-(--color-border) p-2">
          {loadingUsers ? (
            <div className="flex items-center justify-center text-sm text-center text-(--color-text-tertiary) py-6">
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
              <p>Loading...</p>
            </div>
          ) : filteredUsers.length > 0 ? (
            filteredUsers.map((u) => (
              <div
                key={u._id}
                onClick={() => setSelected(u._id)}
                className={`w-full flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors duration-200 ease-in-out ${
                  selected === u._id
                    ? "bg-(--color-surface-tertiary)"
                    : "hover:bg-(--color-surface)"
                }`}
              >
                <Avatar className="h-10 w-10">
                  <AvatarImage src={u.avatar || undefined} />
                  <AvatarFallback>
                    {u.name ? u.name[0].toUpperCase() : "?"}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-(--color-text-primary)">
                    {u.name}
                  </p>
                  <p className="text-sm text-(--color-text-tertiary)">
                    {u.email}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-center text-(--color-text-tertiary) py-6">
              No users found.
            </p>
          )}
        </ScrollArea>
        <Button
          disabled={!selected || loading}
          onClick={handleCreate}
          className="mt-4 w-full bg-(--color-primary) hover:bg-(--color-primary-dark) cursor-pointer transition-colors duration-300 ease-in-out"
        >
          {loading && <Loader2 className="mr-1 h-6 w-6 animate-spin" />}
          {loading ? "Creating..." : "Create Chat"}
        </Button>
      </DialogContent>
    </Dialog>
  );
}
