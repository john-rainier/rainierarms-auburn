import Link from "next/link";
import type { FaqItem } from "@/lib/faqs";
import { STORE_EMAIL, STORE_PHONE_DISPLAY, STORE_PHONE_TEL } from "@/lib/site-config";
import s from "./staccato.module.css";

const PAGE_LINKS = [
  { phrase: "guide to buying a firearm in Washington", href: "/blog/buying-a-firearm-in-washington-auburn/" },
  { phrase: "Auburn gunsmithing page", href: "/gunsmithing/" },
  { phrase: "Auburn FFL transfers page", href: "/ffl-transfers/" },
  { phrase: "in-store pickup page", href: "/in-store-pickup/" },
  { phrase: "contact page", href: "/contact/" },
] as const;

function linkify(text: string) {
  const tokens: { text: string; href?: string; tel?: boolean; mail?: boolean }[] = [{ text }];

  const splitBy = (phrase: string, href: string, kind?: "tel" | "mail") => {
    for (let i = 0; i < tokens.length; i += 1) {
      const token = tokens[i];
      if (token.href) continue;
      const parts = token.text.split(phrase);
      if (parts.length === 1) continue;
      const next: typeof tokens = [];
      parts.forEach((part, index) => {
        if (part) next.push({ text: part });
        if (index < parts.length - 1) {
          next.push({
            text: phrase,
            href,
            tel: kind === "tel",
            mail: kind === "mail",
          });
        }
      });
      tokens.splice(i, 1, ...next);
    }
  };

  splitBy(STORE_PHONE_DISPLAY, `tel:${STORE_PHONE_TEL}`, "tel");
  splitBy(STORE_EMAIL, `mailto:${STORE_EMAIL}`, "mail");
  for (const link of PAGE_LINKS) splitBy(link.phrase, link.href);
  return tokens;
}

function FaqAnswer({ text }: { text: string }) {
  const tokens = linkify(text);
  return (
    <p>
      {tokens.map((token, index) =>
        token.href ? (
          token.tel || token.mail ? (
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

export function StaccatoFaq({ items }: { items: readonly FaqItem[] }) {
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
