"use client";

import { useState } from "react";
import s from "./staccato.module.css";

type Item = {
  model: string;
  label: string;
  barrel: string;
  length: string;
  height: string;
  weight: string;
};

export function StaccatoLineup({
  items,
  heading,
  intro,
  kicker,
  caliberNote,
}: {
  items: Item[];
  heading: string;
  intro: string;
  kicker: string;
  caliberNote: string;
}) {
  const [selected, setSelected] = useState<[number, number]>([0, 2]);

  function toggle(index: number) {
    setSelected((current) => {
      if (current.includes(index)) return current;
      return [current[1], index];
    });
  }

  const pair = [...selected].sort((a, b) => a - b).map((i) => items[i]);

  return (
    <div className={s.lineupGrid}>
      <div>
        <div className={s.sectionHead}>
          <div>
            <p className={s.lineupLabel}>The lineup</p>
            <h2 className={s.lineupH2}>{heading}</h2>
          </div>
          <p className={s.kicker}>{kicker}</p>
        </div>
        <p className={s.lineupIntro}>{intro}</p>
        <p className={s.caliberNote}>{caliberNote}</p>
        <div className={s.cards}>
          {items.map((item, i) => {
            const active = selected.includes(i);
            return (
              <button
                type="button"
                key={item.model}
                className={s.card}
                aria-pressed={active}
                aria-label={`${item.model}, ${item.label}`}
                aria-controls="staccato-comparison"
                onClick={() => toggle(i)}
              >
                <span className={s.cardTop}>
                  <span className={s.cardName}>{item.model.replace("Staccato ", "")}</span>
                  <span className={s.cardMark} aria-hidden="true">
                    {active ? (
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6.2 4.7 9 10 3" stroke="currentColor" strokeWidth="1.8" />
                      </svg>
                    ) : null}
                  </span>
                </span>
                <span className={s.cardLabel}>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div id="staccato-comparison" className={s.compare} aria-live="polite" aria-atomic="true">
        <table>
          <caption className={s.srOnly}>Selected Staccato models compared side by side</caption>
          <thead>
            <tr>
              <td />
              {pair.map((item) => (
                <th scope="col" key={item.model}>
                  {item.model.replace("Staccato ", "")}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Barrel</th>
              {pair.map((item) => (
                <td key={item.model}>{item.barrel}</td>
              ))}
            </tr>
            <tr>
              <th scope="row">Length</th>
              {pair.map((item) => (
                <td key={item.model}>{item.length}</td>
              ))}
            </tr>
            <tr>
              <th scope="row">Height</th>
              {pair.map((item) => (
                <td key={item.model}>{item.height}</td>
              ))}
            </tr>
            <tr>
              <th scope="row">Weight</th>
              {pair.map((item) => (
                <td key={item.model}>{item.weight}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
