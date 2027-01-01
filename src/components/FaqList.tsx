import Link from "next/link";
import type { FaqItem } from "@/lib/faqs";
import { STORE_PHONE_DISPLAY, STORE_PHONE_TEL } from "@/lib/site-config";

const PAGE_LINKS = [
  { phrase: "Auburn FFL transfers page", href: "/ffl-transfers/" },
  { phrase: "in-store pickup page", href: "/in-store-pickup/" },
  { phrase: "Auburn gunsmithing price list", href: "/gunsmithing/pricing/" },
  { phrase: "contact page", href: "/contact/" },
  { phrase: "suppressors page", href: "/suppressors/" },
  { phrase: "Auburn NFA transfers page", href: "/nfa/" },
] as const;

function linkify(text: string) {
  const tokens: { text: string; href?: string; tel?: boolean }[] = [{ text }];

  const splitBy = (phrase: string, href: string, tel = false) => {
    for (let i = 0; i < tokens.length; i += 1) {
      const token = tokens[i];
      if (token.href || token.tel) continue;
      const parts = token.text.split(phrase);
      if (parts.length === 1) continue;
      const next: typeof tokens = [];
      parts.forEach((part, index) => {
        if (part) next.push({ text: part });
        if (index < parts.length - 1) next.push({ text: phrase, href, tel });
      });
      tokens.splice(i, 1, ...next);
    }
  };

  splitBy(STORE_PHONE_DISPLAY, `tel:${STORE_PHONE_TEL}`, true);
  for (const link of PAGE_LINKS) splitBy(link.phrase, link.href);
  return tokens;
}

function FaqAnswer({ text }: { text: string }) {
  const tokens = linkify(text);
  return (
    <p className="mt-3 max-w-3xl text-base leading-[26px] text-bone/75">
      {tokens.map((token, index) =>
        token.href ? (
          token.tel ? (
            <a key={`${token.href}-${index}`} className="underline underline-offset-4" href={token.href}>
              {token.text}
            </a>
          ) : (
            <Link key={`${token.href}-${index}`} className="underline underline-offset-4" href={token.href}>
              {token.text}
            </Link>
          )
        ) : (
          <span key={`${token.text}-${index}`}>{token.text}</span>
        ),
      )}
    </p>
  );
}

export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-hairline border-y border-hairline">
      {items.map((item) => (
        <details key={item.question} className="group py-1">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-display text-xl tracking-tight">
            <span>{item.question}</span>
            <span className="faq-toggle shrink-0 font-mono text-[18px] leading-none text-bone" aria-hidden="true" />
          </summary>
          <FaqAnswer text={item.answer} />
        </details>
      ))}
    </div>
  );
}
