import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/admin-auth";
import { getContent } from "@/lib/content";
import { getMediaFieldValues } from "@/lib/media";
import AdminEditor from "@/components/AdminEditor";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isAuthenticated())) {
    redirect("/admin/login");
  }

  const [content, media] = await Promise.all([getContent(), getMediaFieldValues()]);
  return <AdminEditor initialContent={{ ...content, ...media }} />;
}
