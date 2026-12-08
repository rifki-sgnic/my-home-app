import { createClient } from "@/lib/supabase/server";
import { connection } from "next/server";
import { UserProfileDrawer } from "./UserProfileDrawer";

/**
 * Mengambil data user Supabase yang sedang login dan merender avatar header.
 */
export async function HeaderUserAvatar() {
  await connection();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const email = user?.email || "keluarga@myhome.app";
  const displayName =
    (user?.user_metadata?.full_name as string)?.trim() ||
    email.split("@")[0] ||
    "Keluarga";
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <UserProfileDrawer
      email={email}
      displayName={displayName}
      initial={initial}
    />
  );
}
