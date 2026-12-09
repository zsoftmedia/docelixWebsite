import { redirect } from "next/navigation";

// Short campaign link (/win-your-gift) → default language, like the site root.
export default function WinYourGiftRedirect() {
  redirect("/de/win-your-gift");
}
