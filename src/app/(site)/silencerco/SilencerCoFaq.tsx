import Link from "next/link";
import type { FaqItem } from "@/lib/faqs";
import { STORE_PHONE_DISPLAY, STORE_PHONE_TEL } from "@/lib/site-config";
import s from "../staccato/staccato.module.css";

const PAGE_LINKS = [
  { phrase: "Auburn suppressors page", href: "/suppressors/" },
  { phrase: "Auburn FFL transfers page", href: "/ffl-transfers/" },
] as const;

function linkify(text: string) {
  const tokens: { text: string; href?: string; tel?: boolean }[] = [{ text }];

  const splitBy = (phrase: string, href: string, tel = false) => {
    for (let i = 0; i < tokens.length; i += 1) {
      const token = tokens[i];
      if (token.href) continue;
      const parts = token.text.split(phrase);
      if (parts.length === 1) continue;
      const next: typeof tokens = [];
      parts.forEach((part, index) => {
        if (part) next.push({ text: part });
        if (index < parts.length - 1) {
          next.push({ text: phrase, href, tel });
        }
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
    <p>
      {tokens.map((token, index) =>
        token.href ? (
          token.tel ? (
            <a key={`${token.href}-${index}`} href={token.href}>
              {token.text}
            </a>
          ) : (
            <Link key={`${token.href}-${index}`} href={token.href}>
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

export function SilencerCoFaq({ items }: { items: readonly FaqItem[] }) {
  return (
    <div>
      {items.map((item) => (
        <details key={item.question} className={s.faq}>
          <summary>
            {item.question}
            <span aria-hidden="true" className={s.plus} />
          </summary>
          <FaqAnswer text={item.answer} />
        </details>
      ))}
    </div>
  );
}
