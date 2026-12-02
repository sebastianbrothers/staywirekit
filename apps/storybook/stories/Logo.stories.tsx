import type { Meta, StoryObj } from "@storybook/react-vite";
import guidelines from "@staywirekit/tokens/guidelines.json";
import { Page, Hero, Section, Grid, LogoTile, DownloadLink, brandUrl, repoUrl } from "./guide";

// The mark is "Splice": two solid elbows meeting across an open diagonal
// (Troy's pick, Dec 1 2026, from the GPT-6 Astra logo study). One colour. The
// wordmark is lowercase "staywire" in Fraunces beside it. Original to
// staywire; the SVGs in brand/.../logo mirror this.
// The inline render below is the canonical presentation (real Fraunces);
// LogoTile falls back to a rendered note if an SVG is missing.

function InlineWordmark({ onDark = false }: { onDark?: boolean }) {
  return (
    <span className="inline-flex items-baseline gap-3">
      <svg viewBox="0 0 64 64" width={34} height={34} aria-hidden className="self-center">
        <path
          d="M8 36V23Q8 8 23 8H48L36 20H24Q20 20 20 24V36L8 48Z M56 28V41Q56 56 41 56H16L28 44H40Q44 44 44 40V28L56 16Z"
          fill={onDark ? "var(--color-paper-on-night)" : "var(--color-ink)"}
        />
      </svg>
      <span
        className="font-display font-normal"
        style={{ fontSize: 40, letterSpacing: "-0.01em", color: onDark ? "var(--color-paper-on-night)" : "var(--color-ink)" }}
      >
        staywire
      </span>
    </span>
  );
}

const meta: Meta = {
  title: "Foundations/Logo",
  parameters: { layout: "fullscreen" },
};

export default meta;

type Variant = (typeof guidelines.logo.variants)[number];
const horizontal = guidelines.logo.variants.filter((v) => v.id.startsWith("h-"));
const vertical = guidelines.logo.variants.filter((v) => v.id.startsWith("v-"));

const tiles = (variants: Variant[]) => (
  <Grid min={300}>
    {variants.map((v) => (
      <LogoTile
        key={v.id}
        label={v.label}
        src={brandUrl(v.file)}
        bg={v.bg as "dark" | "light"}
        file={v.file.split("/").pop()!}
      />
    ))}
  </Grid>
);

export const Logo: StoryObj = {
  render: () => (
    <Page>
      <Hero
        title="Logo"
        lead="The mark is Splice: two solid elbows meeting across an open diagonal. One colour, ink on light and paper on night; on an app tile it sits in paper on ink or wire indigo. The wordmark is lowercase Fraunces beside it. Nothing else is sanctioned."
      />
      <DownloadLink href={repoUrl(guidelines.logo.download)}>Browse the logo kit</DownloadLink>

      <Section label="Wordmark" title="The canonical lockup" intro="Set in real Fraunces below — this inline render is the source of visual truth; the SVGs mirror it for export.">
        <div className="flex flex-col gap-(--space-md)">
          <div className="flex items-center rounded-lg border border-border bg-card p-(--space-xl)" style={{ minHeight: 160 }}>
            <InlineWordmark />
          </div>
          <div className="flex items-center rounded-lg border border-border p-(--space-xl)" style={{ minHeight: 160, background: "var(--color-night)" }}>
            <InlineWordmark onDark />
          </div>
        </div>
      </Section>

      <Section label="Lockups" title="Horizontal" intro="The default. Use it wherever the logo sits in a bar, header, or sign-off.">
        {tiles(horizontal)}
      </Section>
      <Section label="Lockups" title="Mark only" intro="For square and centred moments — favicons, avatars, stamps.">
        {tiles(vertical)}
      </Section>
      <Section
        label="Rules"
        title="Use it plainly"
        intro="Clear space: one elbow's thickness on all sides. Never split the mark into two colours, never outline it, never set the wordmark in a sentence. On photography (rare), prefer the mark alone."
      >
        <></>
      </Section>
    </Page>
  ),
};
