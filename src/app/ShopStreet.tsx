"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { shops } from "./shop-examples";
import styles from "./street.module.css";

const count = shops.length;
const wrap = (value: number) => ((value % count) + count) % count;
/** How many shops away from the middle, taking the shorter way round the street. */
const distance = (value: number) => wrap(value + count / 2) - count / 2;

/**
 * A street of shops that loops round, with the chosen one in the middle.
 *
 * `position` counts how many shops the street has moved and may be a fraction, or
 * run past either end. Arrows and clicks change the shop it is heading for, and a
 * drag moves it directly. Shops change sides about five places out, beyond the
 * edges of the screen, so nobody sees the jump.
 */
export function ShopStreet({ selected, onSelect }: { selected: number; onSelect: (index: number) => void }) {
  const [position, setPosition] = useState(selected);
  const [dragging, setDragging] = useState(false);
  const now = useRef(selected);
  const target = useRef(selected);
  const frame = useRef(0);
  const drag = useRef<{ x: number; from: number; width: number; moved: boolean } | null>(null);
  const street = useRef<HTMLDivElement>(null);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function move(to: number) {
    now.current = to;
    setPosition(to);
  }

  function head(to: number) {
    if (to !== target.current) {
      target.current = to;
      onSelect(wrap(to));
    }
  }

  // Glides towards the target, quickly at first and slowing as it arrives.
  function settle() {
    cancelAnimationFrame(frame.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return move(target.current);
    let last = performance.now();
    function step(time: number) {
      const left = target.current - now.current;
      if (Math.abs(left) < 0.002) return move(target.current);
      move(now.current + left * (1 - Math.exp((last - time) / 120)));
      last = time;
      frame.current = requestAnimationFrame(step);
    }
    frame.current = requestAnimationFrame(step);
  }

  function walk(steps: number) {
    head(target.current + steps);
    settle();
  }

  function onKeyDown(event: KeyboardEvent) {
    const steps = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!steps) return;
    event.preventDefault();
    const next = wrap(target.current + steps);
    walk(steps);
    street.current?.querySelectorAll("button")[next].focus({ preventScroll: true });
  }

  function onPointerDown(event: PointerEvent) {
    if (event.button) return;
    const width = street.current?.querySelector("button")?.offsetWidth;
    if (width) drag.current = { x: event.clientX, from: now.current, width, moved: false };
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const held = drag.current;
    if (!held) return;
    if (!event.buttons) {
      // Let go outside the street, where the release can't be seen.
      drag.current = null;
      return;
    }
    const distanceX = event.clientX - held.x;
    if (!held.moved) {
      // A few pixels of movement still count as a click.
      if (Math.abs(distanceX) < 6) return;
      held.moved = true;
      cancelAnimationFrame(frame.current);
      event.currentTarget.setPointerCapture(event.pointerId);
      setDragging(true);
    }
    move(held.from - distanceX / held.width);
    head(Math.round(now.current));
  }

  function onPointerEnd(event: PointerEvent) {
    const held = drag.current;
    if (!held?.moved) {
      drag.current = null;
      return;
    }
    // A short flick is enough to move on by one shop.
    const travelled = now.current - held.from;
    if (event.type === "pointerup" && Math.abs(travelled) > 0.12 && target.current === Math.round(held.from)) {
      head(target.current + Math.sign(travelled));
    }
    setDragging(false);
    settle();
    // The click that ends a drag arrives next, and onClickCapture drops it.
    setTimeout(() => {
      drag.current = null;
    });
  }

  return (
    <div className={styles.carousel}>
      <div
        ref={street}
        className={styles.street}
        role="group"
        aria-label="Business examples"
        data-dragging={dragging}
        style={{ "--position": position } as CSSProperties}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onClickCapture={(event) => {
          if (drag.current?.moved) event.stopPropagation();
        }}
      >
        {shops.map(({ id, title }, index) => (
          <button
            key={id}
            className={styles.shop}
            tabIndex={index === selected ? 0 : -1}
            aria-pressed={index === selected}
            aria-controls={`example-${id}`}
            style={{ "--away": distance(index - position) } as CSSProperties}
            onClick={() => walk(distance(index - target.current))}
          >
            <Image src={`/landing/shops/${id}.svg`} alt="" width={300} height={340} unoptimized draggable={false} />
            <span className={styles.sign}>
              <span>{title}</span>
              {index === selected && <Check aria-hidden="true" />}
            </span>
          </button>
        ))}
        {shops.map(({ id }, index) => (
          <span
            key={id}
            className={styles.between}
            data-kind={index % 2 ? "lamp" : "tree"}
            style={{ "--away": distance(index + 0.5 - position) } as CSSProperties}
          />
        ))}
      </div>
      <div className={styles.controls}>
        <button aria-label="Previous example" onClick={() => walk(-1)}>
          <ArrowLeft size={19} />
        </button>
        <span>
          <b>{selected + 1}</b> / {count}
        </span>
        <button aria-label="Next example" onClick={() => walk(1)}>
          <ArrowRight size={19} />
        </button>
      </div>
    </div>
  );
}
