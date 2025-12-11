"use client";

import styles from "@/styles/preview-banner.module.css";

interface PreviewBannerProps {
  isPreview: boolean;
}

export default function PreviewBanner({ isPreview }: PreviewBannerProps) {
  if (!isPreview) {
    return null;
  }

  return (
    <div className={styles.banner}>
      <span className={styles.text}>
        🔒 Preview Mode Active - You are viewing draft/unpublished content
      </span>
      <a href="/api/exit-preview" className={styles.exitLink}>
        Exit Preview
      </a>
    </div>
  );
}
