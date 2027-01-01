"use client";

import { useState } from "react";
import s from "../staccato/staccato.module.css";
import local from "./silencerco.module.css";

type Item = {
  model: string;
  line: string;
};

export function SilencerCoLineup({
  items,
  heading,
  intro,
  kicker,
}: {
  items: Item[];
  heading: string;
  intro: string;
  kicker: string;
}) {
  const [selected, setSelected] = useState(0);

  return (
    <div>
      <div className={[s.sectionHead, local.sectionHead].join(" ")}>
        <div>
          <p className={s.lineupLabel}>The lineup</p>
          <h2 id="models-heading" className={s.lineupH2}>
            {heading}
          </h2>
        </div>
        <p className={s.kicker}>{kicker}</p>
      </div>
      <p className={s.lineupIntro}>{intro}</p>
      <div className={[s.cards, local.cards].join(" ")}>
        {items.map((item, i) => {
          const active = selected === i;
          return (
            <button
              type="button"
              key={item.model}
              className={[s.card, local.card].join(" ")}
              aria-pressed={active}
              aria-label={`${item.model}, ${item.line}`}
              onClick={() => setSelected(i)}
            >
              <span className={s.cardTop}>
                <span className={[s.cardName, local.cardName].join(" ")}>{item.model}</span>
                <span className={s.cardMark} aria-hidden="true">
                  {active ? (
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6.2 4.7 9 10 3" stroke="currentColor" strokeWidth="1.8" />
                    </svg>
                  ) : null}
                </span>
              </span>
              <span className={[s.cardLabel, local.cardLine].join(" ")}>{item.line}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
