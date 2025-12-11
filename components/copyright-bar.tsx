import { draftMode } from "next/headers";
import { performRequest } from "@/lib/datocms";
import COPYRIGHT_BAR_QUERY from "@/lib/queries/copyright";
import { CopyrightBarQueryResponse } from "@/lib/types/copyright";
import styles from "@/styles/copyright-bar.module.css";

export default async function CopyrightBar() {
  const { isEnabled } = await draftMode();

  let copyrightText = "";
  try {
    const copyrightData = (await performRequest(COPYRIGHT_BAR_QUERY, {
      includeDrafts: isEnabled,
    })) as CopyrightBarQueryResponse;

    if (copyrightData.copyrightBar?.copyrightText) {
      copyrightText = copyrightData.copyrightBar.copyrightText;
    }
  } catch {
    return null;
  }

  if (!copyrightText) {
    return null;
  }

  return (
    <footer className={styles.copyrightBar}>
      <p className={styles.copyrightText}>{copyrightText}</p>
    </footer>
  );
}
