import { useEffect } from "react";
import { useRouter } from "next/router";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const locale = router.locale ?? "en";
    void router.replace(`/${locale}/docs/v1/getting-started`);
  }, [router]);

  return null;
}
