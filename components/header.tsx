"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import styles from "@/styles/header.module.css";
import Image from "next/image";

interface NavElement {
  label: string;
  slug: string;
  arrowSymbol: boolean;
}

interface HeaderProps {
  navElements: NavElement[];
}

export default function Header({ navElements }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (isMenuOpen || isClosing) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [isMenuOpen, isClosing]);

  const handleCloseMenu = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsMenuOpen(false);
      setIsClosing(false);
    }, 300);
  };

  return (
    <>
      <header className={styles.header}>
        <nav className={styles.nav}>
          <div className={styles.navContainer}>
            {navElements.map((item, index) => (
              <Link
                key={index}
                href={item.slug}
                className={styles.navLink}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
                {item.arrowSymbol && (
                  <span className={styles.arrow}>
                    <Image
                      src="/images/arrow.svg"
                      alt="Arrow"
                      width={24}
                      height={24}
                    />
                  </span>
                )}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      <button
        className={styles.menuButton}
        onClick={() => setIsMenuOpen(true)}
        aria-label="Open menu"
      >
        <Image src="/images/hamburger.svg" alt="Menu" width={40} height={40} />
      </button>

      {isMenuOpen && (
        <div
          className={`${styles.menuOverlay} ${
            isClosing ? styles.menuOverlayClosing : ""
          }`}
          onClick={handleCloseMenu}
        >
          <div
            className={`${styles.menuContent} ${
              isClosing ? styles.menuContentClosing : ""
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className={styles.closeButton}
              onClick={handleCloseMenu}
              aria-label="Close menu"
            >
              <Image
                src="/images/close.svg"
                alt="Close"
                width={24}
                height={24}
              />
            </button>
            <nav className={styles.mobileNav}>
              {navElements.map((item, index) => (
                <Link
                  key={index}
                  href={item.slug}
                  className={styles.mobileNavLink}
                  onClick={handleCloseMenu}
                >
                  {item.label}
                  {item.arrowSymbol && (
                    <span className={styles.mobileArrow}>
                      <Image
                        src="/images/arrow.svg"
                        alt="Arrow"
                        width={24}
                        height={24}
                      />
                    </span>
                  )}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
