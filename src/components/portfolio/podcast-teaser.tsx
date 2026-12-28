"use client";

import { ArrowUpRight, Headphones } from "lucide-react";
import { Reveal } from "./reveal";
import { PODCAST_EPISODE_URL } from "@/lib/links";

export function PodcastTeaser() {
  return (
    <section className="border-y border-border py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <Reveal>
          <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">
                <span aria-hidden="true" className="h-px w-10 bg-accent/60" />
                The LitJames Podcast
              </p>
              <h2 className="mt-5 font-display font-light text-3xl leading-tight text-foreground sm:text-4xl">
                It Comes In Waves{" "}
                <span className="italic">with Rukky Brume</span>
              </h2>
            </div>
            <a
              href={PODCAST_EPISODE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Listen to It Comes In Waves with Rukky Brume on Spotify"
              className="group inline-flex w-fit shrink-0 items-center gap-3 border border-border px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground transition-colors hover:border-foreground"
            >
              <Headphones className="h-4 w-4 text-accent" aria-hidden="true" />
              Listen on Spotify
              <ArrowUpRight
                className="h-3.5 w-3.5 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
