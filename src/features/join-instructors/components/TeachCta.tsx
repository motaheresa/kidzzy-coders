import { Button } from "@/shared/ui/atoms/Button";
import { Container } from "@/shared/ui/atoms/Container";
import { Doodle } from "@/shared/ui/atoms/Doodle";
import { Icon } from "@/shared/ui/atoms/Icon";
import styles from "./TeachCta.module.css";

/** Small band on the landing page that sends instructors to the /join page. */
export function TeachCta() {
  return (
    <section className={styles.section} aria-labelledby="teach-cta-title">
      <Container>
        <div className={styles.band} data-reveal="scale">
          <Doodle kind="code" color="rgb(255 255 255 / 0.16)" size={110} motion="float" style={{ top: "-18%", insetInlineStart: "4%" }} />
          <Doodle kind="spark" color="var(--yellow-400)" size={26} motion="pulse" style={{ bottom: "18%", insetInlineStart: "30%" }} />
          <div className={styles.text}>
            <h2 id="teach-cta-title">مدرس برمجة؟ اشتغل معانا من بيتك</h2>
            <p>مواعيد مرنة، ومنهج وpresentations جاهزة لكل سيشن، وجروبات صغيرة.</p>
          </div>
          <Button href="/join" variant="accent" size="lg" icon={<Icon name="arrowLeft" size={22} />}>
            قدم كمدرس
          </Button>
        </div>
      </Container>
    </section>
  );
}
