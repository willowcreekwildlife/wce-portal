import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/admin-auth";
import { getContent } from "@/lib/content";
import AdminEditor from "@/components/AdminEditor";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isAuthenticated())) {
    redirect("/admin/login");
  }

  const content = await getContent();
  return <AdminEditor initialContent={content} />;
}
