/* eslint-disable */
// Originkit — props baked into the default export.
"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type FontStyle = React.CSSProperties;

type SplitBy = "characters" | "words";

export type ScrollHighlightProps = {
    text?: string;
    font?: FontStyle;
    className?: string;

    dimColor?: string;
    highlightColor?: string;

    splitBy?: SplitBy;
    scrollStart?: string;
    scrollEnd?: string;
    scrub?: boolean | number;
};

const CHAR_STAGGER = 0.03;
const WORD_STAGGER = 0.1;

function __OriginkitBase_ScrollHighlight({
    text = "Every word in this paragraph will light up as you scroll through it.",

    font,
    className,

    dimColor = "rgba(255, 255, 255, 0.15)",
    highlightColor = "#FFFFFF",

    splitBy = "words",
    scrollStart = "top 85%",
    scrollEnd = "bottom 45%",
    scrub = true,
}: ScrollHighlightProps) {
    const containerRef = useRef<HTMLParagraphElement>(null);
    const words = text.trim().split(/\s+/).filter(Boolean);
    const chars = Array.from(text);
    const stagger = splitBy === "characters" ? CHAR_STAGGER : WORD_STAGGER;

    useEffect(() => {
        const paragraph = containerRef.current;
        if (!paragraph) return;

        const targets = paragraph.querySelectorAll(
            splitBy === "characters" ? ".char" : ".word"
        );

        const ctx = gsap.context(() => {
            gsap.set(targets, {
                color: dimColor,
            });

            gsap.to(targets, {
                color: highlightColor,
                stagger,
                scrollTrigger: {
                    trigger: paragraph,
                    start: scrollStart,
                    end: scrollEnd,
                    scrub,
                },
            });
        }, paragraph);

        ScrollTrigger.refresh();

        return () => ctx.revert();
    }, [
        text,
        dimColor,
        highlightColor,
        splitBy,
        stagger,
        scrollStart,
        scrollEnd,
        scrub,
    ]);

    return (
        <p
            ref={containerRef}
            className={className}
            style={{
                margin: 0,
                display: "block",
                whiteSpace: "pre-wrap",
                color: dimColor,
                ...font,
            }}
        >
            {splitBy === "characters"
                ? chars.map((char, index) => (
                      <span
                          key={`${char}-${index}`}
                          className="char"
                          style={{
                              display: "inline-block",
                              color: dimColor,
                          }}
                      >
                          {char === " " ? "\u00A0" : char}
                      </span>
                  ))
                : words.map((word, index) => (
                      <React.Fragment key={`${word}-${index}`}>
                          <span
                              className="word"
                              style={{
                                  display: "inline-block",
                                  color: dimColor,
                              }}
                          >
                              {word}
                          </span>
                          {index < words.length - 1 ? " " : null}
                      </React.Fragment>
                  ))}
        </p>
    );
}

const __originkitPresetProps: ScrollHighlightProps = {
    text: "Every detail matters. Small interactions shape perception, build trust, and transform ordinary experiences into memorable ones.",
    scrub: true,
    splitBy: "words",
    dimColor: "rgba(255, 255, 255, 0.15)",
    scrollEnd: "bottom 45%",
    scrollStart: "top 85%",
    highlightColor: "#FFFFFF",
};

export default function ScrollHighlight(props: ScrollHighlightProps) {
    return (
        <__OriginkitBase_ScrollHighlight
            {...__originkitPresetProps}
            {...props}
        />
    );
}
