"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import styles from "./page.module.css";

const navItems = [
  { key: "profile", icon: "/assets/icons%202/Vector-9.svg", alt: "Perfil", wide: true },
  { key: "automation", icon: "/assets/icons%202/btn_production.svg", alt: "Automatización"},
  { key: "inventory", icon: "/assets/icons%202/Group%20290072.svg", alt: "Inventario" },
  { key: "alerts", icon: "/assets/icons%202/Group%20629586.svg", alt: "Alertas" },
  { key: "settings", icon: "/assets/icons%202/Group%20629628.svg", alt: "Configuración" },
  { key: "analytics", icon: "/assets/icons%202/Group-1.svg", alt: "Analíticas" },
  { key: "schedule", icon: "/assets/icons%202/Group%20290074.svg", alt: "Agenda" },
  { key: "night", icon: "/assets/icons%202/Modo%20oscuro/Vector-8.svg", alt: "Modo nocturno", wide: true },
];

const pinDot = "/assets/icons%202/Ellipse%20115.svg";

const keypadLayout = [
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  ".",
  "0",
  "delete",
];

export default function HomePage() {
  const router = useRouter();
  const [pinDigits, setPinDigits] = useState<string[]>([]);

  useEffect(() => {
    if (pinDigits.length !== 4) {
      return;
    }

    const enteredPin = pinDigits.join("");

    if (enteredPin === "1234") {
      const redirectTimeout = setTimeout(() => {
        router.push("/colors");
      }, 200);

      return () => clearTimeout(redirectTimeout);
    }

    const resetTimeout = setTimeout(() => {
      setPinDigits([]);
    }, 600);

    return () => clearTimeout(resetTimeout);
  }, [pinDigits, router]);

  const handleKeypadInput = (value: string) => {
    if (value === "delete") {
      setPinDigits((prev) => (prev.length ? prev.slice(0, -1) : prev));
      return;
    }

    if (!/^[0-9]$/.test(value)) {
      return;
    }

    setPinDigits((prev) => {
      if (prev.length >= 4) {
        return prev;
      }

      return [...prev, value];
    });
  };

  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <div className={styles.mainGrid}>
          <section className={styles.leftPanel}>
            <div className={styles.logoWrapper}>
              <div className={styles.logoImage}>
                <Image
                  src="/assets/icons%201/Logo%20candela.svg"
                  alt="CandelaSoft"
                  fill
                  sizes="(max-width: 768px) 240px, 320px"
                  priority
                />
              </div>
            </div>

            <div className={styles.heroWrapper}>
              <Image
                src="/assets/img/source/CS.png"
                alt="Módulo esférico"
                width={637}
                height={607}
                className={styles.heroImage}
                priority
              />
            </div>
          </section>

          <aside className={styles.rightColumn}>
            <div className={styles.glassPanel}>
              <div className={styles.interactionArea}>
                <div className={styles.rolesColumn}>
                  <div className={styles.roleCard}>
                    <div className={styles.roleContent}>
                      <div className={styles.roleBadge}>
                        <Image
                          src="/assets/icons%202/Icon.svg"
                          alt="Manager"
                          width={64}
                          height={64}
                          className={styles.roleIcon}
                        />
                      </div>
                      <div className={styles.roleText}>
                        <span className={styles.roleTitle}>Manager</span>
                      </div>
                    </div>
                  </div>

                  <div className={styles.roleCard}>
                    <div className={styles.roleContent}>
                      <div className={styles.roleBadge}>
                        <Image
                          src="/assets/icons%202/Icon-1.svg"
                          alt="Técnico"
                          width={64}
                          height={64}
                          className={styles.roleIcon}
                        />
                      </div>
                      <div className={styles.roleText}>
                        <span className={styles.roleTitle}>Técnico</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={styles.pinSection}>
                  <div className={styles.pinDots}>
                      {Array.from({ length: 4 }).map((_, index) => {
                        const filled = index < pinDigits.length;
                        return (
                          <div
                            key={index}
                            className={`${styles.pinBox} ${filled ? styles.pinBoxFilled : ""}`.trim()}
                          >
                            <Image
                              src={pinDot}
                              alt={`PIN indicador ${index + 1}`}
                              width={22}
                              height={22}
                              className={`${styles.dotImage} ${filled ? styles.dotImageVisible : ""}`.trim()}
                            />
                          </div>
                        );
                      })}
                  </div>

                  <div className={styles.keypad}>
                    {keypadLayout.map((value) => {
                      if (value === "delete") {
                        return (
                            <div
                              key={value}
                              className={`${styles.keyButton} ${styles.keyButtonIcon}`}
                              role="button"
                              tabIndex={0}
                              aria-label="Borrar"
                              onClick={() => handleKeypadInput(value)}
                            >
                            <Image
                              src="/assets/icons%202/Delete%20Button.svg"
                              alt="Borrar"
                              width={38}
                              height={38}
                              className={styles.deleteIcon}
                            />
                          </div>
                        );
                      }

                      return (
                        <div
                          key={value}
                          className={`${styles.keyButton} ${
                            value === "." ? styles.keyButtonGhost : ""
                          }`.trim()}
                          role="button"
                          tabIndex={0}
                          onClick={() => handleKeypadInput(value)}
                        >
                          {value}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <nav className={styles.navBar}>
          {navItems.map((item) => (
            <div
              key={item.key}
              className={`${styles.navItem} ${item.wide ? styles.navItemWide : ""}`.trim()}
            >
              <Image
                src={item.icon}
                alt={item.alt}
                width={44}
                height={44}
                className={`${styles.navIcon}`.trim()}
              />
            </div>
          ))}
        </nav>
      </div>
    </main>
  );
}
