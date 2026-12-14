import { ArrowRightIcon } from "lucide-react";
import type { ComponentType } from "react";
import Image from "next/image";
import Link from "next/link";
import { Install } from "@/components/docs/install";
import { categories, categoryTitle, formatBytes, getComponents, stats } from "@/docs";
import FieldDefault from "@/docs/examples/field-default";
import { getT } from "@/i18n/server";
import { siteUrl } from "@/lib/site";
import { Button } from "@/registry/cd/ui/button";

// Preview of each card: the first example of the component (Form's would be too big for the card).
const thumbs: Record<string, ComponentType> = { form: FieldDefault };

export default async function Home() {
  const { tr, href } = await getT();
  const home = tr.app.home;
  const components = getComponents(tr);
  return (
    <>
      <section className="border-b">
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-4 py-16 lg:grid-cols-[1fr_auto] lg:px-6 lg:py-24">
          <div>
            <Image
              alt=""
              className="mb-8 size-20 -rotate-6 rounded-[20px] border-2 border-black bg-card shadow-[5px_5px_0_var(--brand)] lg:hidden"
              height={80}
              src="/mascot.svg"
              width={80}
            />
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 font-mono text-muted-foreground text-xs">
              <span className="size-1.5 rounded-full bg-brand" /> {home.badge({ count: String(stats.count) })}
            </p>
            <h1 className="max-w-[720px] text-balance font-bold font-heading text-[44px] leading-[1.02] tracking-[-0.03em] sm:text-[60px]">
              {home.title}
            </h1>
            <p className="mt-5 max-w-[560px] text-pretty text-[18px] text-muted-foreground leading-relaxed">
              {home.lead}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button nativeButton={false} render={<Link href={href("/docs/installation")} />} size="lg" variant="brand">
                {home.install} <ArrowRightIcon aria-hidden="true" />
              </Button>
              <Button nativeButton={false} render={<Link href="#components" />} size="lg" variant="outline">
                {home.browse}
              </Button>
            </div>
            <dl className="mt-12 grid max-w-[560px] grid-cols-3 gap-6 border-t pt-6">
              {[
                { value: formatBytes(stats.avg), label: home.stats.avg },
                { value: `${stats.server}`, label: home.stats.noJs },
                { value: "Base UI", label: home.stats.accessible },
              ].map((s) => (
                <div key={s.label}>
                  <dt className="text-muted-foreground text-xs">{s.label}</dt>
                  <dd className="mt-1 font-bold font-heading text-2xl tabular-nums tracking-[-0.02em]">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Mascot: the same cartoon as the portfolio, stuck on like a sticker. The drawing has no background: card fill follows the theme, the ink shadow inverts with it. */}
          <div className="relative mx-auto hidden w-fit lg:block">
            <Image
              alt=""
              className="size-64 animate-sticker -rotate-6 rounded-[44px] border-[3px] border-black bg-card shadow-[10px_10px_0_var(--brand)]"
              height={256}
              priority
              src="/mascot.svg"
              width={256}
            />
            <span className="absolute -top-6 -left-24 animate-sticker rounded-2xl border-[3px] border-black bg-white px-4 py-2 font-heading font-semibold text-[#1c1c1c] text-lg [animation-delay:250ms] after:absolute after:top-full after:right-6 after:-mt-[7px] after:size-3.5 after:rotate-45 after:border-black after:border-r-[3px] after:border-b-[3px] after:bg-white">
              {home.sticker}
            </span>
          </div>
        </div>
      </section>

      <section className="border-b bg-card/50">
        <div className="mx-auto max-w-[1400px] px-4 py-8 lg:px-6">
          <p className="mb-3 text-muted-foreground text-sm">{home.installIntro}</p>
          <div className="max-w-[760px]">
            <Install urls={[`${siteUrl}/r/all.json`]} />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1400px] scroll-mt-20 px-4 py-16 lg:px-6" id="components">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-bold font-heading text-[32px] tracking-[-0.02em]">{home.componentsTitle}</h2>
            <p className="mt-1 text-muted-foreground">{home.componentsLead}</p>
          </div>
          <Link className="text-muted-foreground text-sm underline-offset-4 hover:text-foreground hover:underline" href={href("/docs/performance")}>
            {home.measure}
          </Link>
        </div>

        {categories.map((category) => (
          <div className="mb-12" key={category}>
            <h3 className="mb-4 flex items-center gap-4 font-medium text-muted-foreground text-sm">
              {categoryTitle(category, tr).toLowerCase()} <span aria-hidden="true" className="h-px flex-1 bg-border" />
            </h3>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {components
                .filter((c) => c.category === category)
                .map((c) => {
                  const Thumb = thumbs[c.name] ?? c.doc.examples[0].Component;
                  return (
                    <li key={c.name}>
                      {/* The link covers the card through ::after instead of wrapping it: previews may contain links, and <a> inside <a> is invalid HTML. */}
                      <div className="group relative flex h-full flex-col overflow-hidden rounded-xl border bg-card transition-[border-color] duration-base hover:border-brand has-focus-visible:ring-2 has-focus-visible:ring-ring">
                        <div className="relative flex h-44 items-center justify-center overflow-hidden border-b bg-background px-4">
                          {/* Real preview, but inert: the whole card is the link. */}
                          <div className="pointer-events-none origin-center scale-[0.8]" inert>
                            <Thumb />
                          </div>
                        </div>
                        <div className="flex flex-1 flex-col gap-1 p-4">
                          <div className="flex items-center justify-between gap-2">
                            <Link
                              className="font-heading font-medium outline-none after:absolute after:inset-0"
                              href={href(`/docs/components/${c.name}`)}
                            >
                              {c.title}
                            </Link>
                            <span className="font-mono text-muted-foreground text-xs tabular-nums">{formatBytes(c.metric.gzip)}</span>
                          </div>
                          <p className="line-clamp-2 text-muted-foreground text-sm">{c.description}</p>
                          <p className="mt-auto pt-2 font-mono text-[11px] text-muted-foreground">
                            {c.metric.client ? home.client : home.server}
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
            </ul>
          </div>
        ))}
      </section>
    </>
  );
}
