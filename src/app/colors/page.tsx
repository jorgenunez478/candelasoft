import Image from "next/image";
import styles from "./page.module.css";

const navItems = [
  { key: "manager", label: "MANAGER", wide: true },
  { key: "automation", icon: "/assets/icons%202/btn_production.svg", alt: "Automatización" },
  { key: "cube", icon: "/assets/icons%202/Group%20290072.svg", alt: "Módulos" },
  { key: "alert", icon: "/assets/icons%202/Group%20629586.svg", alt: "Alertas" },
  { key: "gear", icon: "/assets/icons%202/Group%20629628.svg", alt: "Ajustes" },
  { key: "chart", icon: "/assets/icons%202/Group-1.svg", alt: "Analíticas" },
  { key: "schedule", icon: "/assets/icons%202/Group%20290074.svg", alt: "Programación" },
  { key: "night", icon: "/assets/icons%202/Modo%20oscuro/Vector-8.svg", alt: "Modo nocturno", wide: true },
];

const palette = [
  { key: "red", name: "Rojo", gradient: "linear-gradient(180deg, #f94346 0%, #b12125 100%)" },
  { key: "blue", name: "Azul", gradient: "linear-gradient(180deg, #3db0ff 0%, #0055ff 100%)" },
  { key: "green", name: "Verde", gradient: "linear-gradient(180deg, #6dff88 0%, #1f8f47 100%)" },
  { key: "yellow", name: "Amarillo", gradient: "linear-gradient(180deg, #ffe186 0%, #b88a14 100%)" },
  { key: "white", name: "Blanco", gradient: "linear-gradient(180deg, #eef2ff 0%, #d0d5e3 100%)" },
  { key: "black", name: "Negro", gradient: "linear-gradient(180deg, #262a33 0%, #0f1115 100%)" },
];

export default function ColorsPage() {
  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <header className={styles.topBar}>
          <span className={styles.programLabel}>PROGRAMA</span>

          <div className={styles.branding}>
            <Image
              src="/assets/icons%201/Logo%20candela.svg"
              alt="CandelaSoft"
              width={180}
              height={48}
              priority
            />
          </div>

          <div className={styles.metaInfo}>
            <span className={styles.metaPrimary}>14.08.2025</span>
            <span className={styles.metaSecondary}>9:04 AM</span>
          </div>
        </header>

        <section className={styles.board}>
          <button className={styles.closeButton} aria-label="Cerrar">
            <Image
              src="/assets/icons%201/Group%20290205.svg"
              alt="Cerrar"
              width={20}
              height={20}
            />
          </button>

          <div className={styles.boardHeader}>
            <h1 className={styles.boardTitle}>Colores</h1>
          </div>

          <div className={styles.boardContent}>
            <div className={styles.paletteCard}>
              <div className={styles.cardTop}>Colores</div>
              <div className={styles.cardBody}>
                <div className={styles.paletteGrid}>
                  {palette.map((color) => (
                    <div key={color.key} className={styles.paletteItem}>
                      <span
                        className={styles.paletteSwatch}
                        style={{ background: color.gradient }}
                      />
                      <span className={styles.paletteLabel}>{color.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className={styles.controlsColumn}>
              <div className={styles.controlCard}>
                <div className={styles.cardTop}>Contar Colores</div>
                <div className={styles.cardBody}>
                  <div className={styles.controlLayout}>
                    <div className={styles.controlLeft}>
                      <div className={styles.controlToggleRow}>
                        <div className={`${styles.toggle} ${styles.toggleActive}`}>Si</div>
                        <div className={styles.toggle}>No</div>
                      </div>
                    </div>
                    <div className={styles.slotRow}>
                      <div className={`${styles.slot} ${styles.slotActive}`}>x</div>
                      <div className={styles.slot} />
                      <div className={styles.slot} />
                    </div>

                    <div className={styles.controlLeft}>
                      <button className={styles.addButton}>Añadir +</button>
                    </div>
                    <div className={styles.slotRow}>
                      <div className={styles.slot} />
                      <div className={styles.slot} />
                      <div className={styles.slot} />
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.controlCard}>
                <div className={styles.cardTop}>Descartar Colores</div>
                <div className={styles.cardBody}>
                  <div className={styles.controlLayout}>
                    <div className={styles.controlLeft}>
                      <div className={styles.controlToggleRow}>
                        <div className={styles.toggle}>Si</div>
                        <div className={`${styles.toggle} ${styles.toggleActive}`}>No</div>
                      </div>
                    </div>
                    <div className={styles.slotRow}>
                      <div className={styles.slot} />
                      <div className={styles.slot} />
                      <div className={styles.slot} />
                    </div>

                    <div className={styles.controlLeft}>
                      <button className={styles.addButton}>Añadir +</button>
                    </div>
                    <div className={styles.slotRow}>
                      <div className={styles.slot} />
                      <div className={styles.slot} />
                      <div className={styles.slot} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <aside className={styles.previewCard}>
              <div className={styles.previewSurface}>
                <div className={styles.previewSwatch} />
              </div>

              <div className={styles.previewActions}>
                <button className={`${styles.previewButton} ${styles.previewButtonGhost}`}>
                  Reset
                </button>
                <button className={styles.previewButton}>
                  Guardar
                </button>
              </div>
            </aside>
          </div>
        </section>

        <nav className={styles.navBar}>
          {navItems.map((item) => (
            <div
              key={item.key}
              className={`${styles.navItem} ${item.wide ? styles.navItemWide : ""}`.trim()}
            >
              {item.label ? (
                <span className={styles.navLabel}>{item.label}</span>
              ) : (
                <Image
                  src={item.icon ?? ""}
                  alt={item.alt ?? ""}
                  width={36}
                  height={36}
                  className={styles.navIcon}
                />
              )}
            </div>
          ))}
        </nav>
      </div>
    </main>
  );
}
