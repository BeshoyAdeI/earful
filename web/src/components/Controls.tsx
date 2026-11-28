import {
  HeartIcon,
  MusicNotesIcon,
  PauseIcon,
  PlayIcon,
  RepeatIcon,
  RepeatOnceIcon,
  ShuffleIcon,
  SkipBackIcon,
  SkipForwardIcon,
  SpeakerHighIcon,
  SpeakerLowIcon,
  SpeakerXIcon,
  QueueIcon,
  VideoCameraIcon,
} from "@phosphor-icons/react";
import { useState } from "react";
import { useShallow } from "zustand/react/shallow";
import { useT } from "../i18n";
import { capabilities } from "../lib/api";
import { cn, formatTime } from "../lib/format";
import type { Track } from "../lib/types";
import { usePlayer } from "../player/player";
import { useLibrary } from "../stores/library";
import { IconButton, PlayDisc } from "./IconButton";
import { Slider } from "./Slider";

export function PlayPauseIcon({ size = 22 }: { size?: number }) {
  const status = usePlayer((s) => s.status);
  if (status === "loading") {
    return <span className="block size-[18px] animate-spin rounded-full border-2 border-current border-t-transparent" />;
  }
  return status === "playing" ? <PauseIcon size={size} weight="fill" /> : <PlayIcon size={size} weight="fill" />;
}

/** The phone player's play order, one button for all of it: in order → shuffle → repeat queue → repeat track. */
type PlayMode = "order" | "shuffle" | "all" | "one";
const PLAY_MODES: PlayMode[] = ["order", "shuffle", "all", "one"];

function PlayModeButton({ disabled }: { disabled: boolean }) {
  const t = useT();
  const { shuffle, repeat, toggleShuffle, cycleRepeat } = usePlayer(
    useShallow((s) => ({ shuffle: s.shuffle, repeat: s.repeat, toggleShuffle: s.toggleShuffle, cycleRepeat: s.cycleRepeat })),
  );
  // Repeat wins when both are on (set from the desktop layout): that's what decides the next track.
  const mode: PlayMode = repeat === "one" ? "one" : repeat === "all" ? "all" : shuffle ? "shuffle" : "order";
  const nextMode = PLAY_MODES[(PLAY_MODES.indexOf(mode) + 1) % PLAY_MODES.length]!;
  const go = () => {
    const wantShuffle = nextMode === "shuffle";
    const wantRepeat = nextMode === "all" ? "all" : nextMode === "one" ? "one" : "off";
    if (shuffle !== wantShuffle) toggleShuffle();
    // Repeat cycles off → all → one; step until it lands on the wanted value.
    for (let i = 0; i < 3 && usePlayer.getState().repeat !== wantRepeat; i++) cycleRepeat();
  };
  const Glyph = mode === "one" ? RepeatOnceIcon : mode === "all" ? RepeatIcon : ShuffleIcon;
  const label = { order: t.player.modeOrder, shuffle: t.player.shuffleOn, all: t.player.repeatAll, one: t.player.repeatOne }[mode];
  return (
    <IconButton label={label} title={label} active={mode !== "order"} size="lg" onClick={go} disabled={disabled}>
      <Glyph size={22} />
      {mode !== "order" && <span className="absolute bottom-0.5 size-1 rounded-full bg-accent-text" />}
    </IconButton>
  );
}

/**
 * `big`: the phone's full-screen player. Its outer buttons are the play-mode button (left) and the queue (right,
 * through `onQueue`); the compact desktop bar keeps separate shuffle and repeat buttons.
 */
export function Transport({ big = false, onQueue, queueOpen = false }: { big?: boolean; onQueue?: () => void; queueOpen?: boolean }) {
  const t = useT();
  const p = usePlayer(
    useShallow((s) => ({
      hasQueue: s.queue.length > 0,
      status: s.status,
      shuffle: s.shuffle,
      repeat: s.repeat,
      toggle: s.toggle,
      prev: s.prev,
      next: s.next,
      toggleShuffle: s.toggleShuffle,
      cycleRepeat: s.cycleRepeat,
    })),
  );
  const hasTrack = p.hasQueue;
  const RepeatGlyph = p.repeat === "one" ? RepeatOnceIcon : RepeatIcon;
  const repeatLabel = { off: t.player.repeatOff, all: t.player.repeatAll, one: t.player.repeatOne }[p.repeat];
  const iconSize = big ? 26 : 19;

  return (
    <div className={cn("flex items-center", big ? "justify-between" : "gap-2")}>
      {big ? (
        <PlayModeButton disabled={!hasTrack} />
      ) : (
      <IconButton
        label={p.shuffle ? t.player.shuffleOn : t.player.shuffleOff}
        active={p.shuffle}
        size={big ? "lg" : "sm"}
        onClick={p.toggleShuffle}
        disabled={!hasTrack}
      >
        <ShuffleIcon size={big ? 22 : 17} />
        {p.shuffle && <span className="absolute bottom-0.5 size-1 rounded-full bg-accent-text" />}
      </IconButton>
      )}
      <IconButton label={t.player.previous} size={big ? "lg" : "md"} onClick={p.prev} disabled={!hasTrack} className="text-fg">
        <SkipBackIcon size={iconSize} weight="fill" className="rtl:-scale-x-100" />
      </IconButton>
      <PlayDisc
        label={p.status === "playing" ? t.common.pause : t.common.play}
        px={big ? 72 : 40}
        onClick={p.toggle}
        disabled={!hasTrack}
      >
        <PlayPauseIcon size={big ? 30 : 20} />
      </PlayDisc>
      <IconButton label={t.player.next} size={big ? "lg" : "md"} onClick={p.next} disabled={!hasTrack} className="text-fg">
        <SkipForwardIcon size={iconSize} weight="fill" className="rtl:-scale-x-100" />
      </IconButton>
      {big && onQueue ? (
        <IconButton label={queueOpen ? t.nowPlaying.backToPlayer : t.nowPlaying.showQueue} active={queueOpen} size="lg" onClick={onQueue}>
          <QueueIcon size={22} />
        </IconButton>
      ) : (
      <IconButton
        label={repeatLabel}
        active={p.repeat !== "off"}
        size={big ? "lg" : "sm"}
        onClick={p.cycleRepeat}
        disabled={!hasTrack}
      >
        <RepeatGlyph size={big ? 22 : 17} />
        {p.repeat !== "off" && <span className="absolute bottom-0.5 size-1 rounded-full bg-accent-text" />}
      </IconButton>
      )}
    </div>
  );
}

export function Scrubber({ touch = false, className }: { touch?: boolean; className?: string }) {
  const t = useT();
  const position = usePlayer((s) => s.position);
  const duration = usePlayer((s) => s.duration);
  const buffered = usePlayer((s) => s.buffered);
  const seek = usePlayer((s) => s.seek);
  const [scrub, setScrub] = useState<number | null>(null);
  const shown = scrub ?? position;

  const time = <span dir="ltr" className="w-10 shrink-0 font-mono text-[11px] text-fg-3 tabular-nums">{formatTime(shown)}</span>;
  const total = <span dir="ltr" className="w-10 shrink-0 text-end rtl:text-start font-mono text-[11px] text-fg-3 tabular-nums">{formatTime(duration)}</span>;

  if (touch) {
    return (
      <div className={className}>
        <Slider label={t.player.progress} value={position} max={duration} buffered={buffered} onChange={seek} onScrub={setScrub} showThumb step={5} valueText={formatTime} />
        <div className="mt-0.5 flex justify-between">
          {time}
          {total}
        </div>
      </div>
    );
  }
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <span className="text-end">{time}</span>
      <Slider label={t.player.progress} value={position} max={duration} buffered={buffered} onChange={seek} onScrub={setScrub} step={5} valueText={formatTime} className="flex-1" />
      {total}
    </div>
  );
}

export function Volume({ className, touch = false }: { className?: string; touch?: boolean }) {
  const t = useT();
  const volume = usePlayer((s) => s.volume);
  const muted = usePlayer((s) => s.muted);
  const setVolume = usePlayer((s) => s.setVolume);
  const toggleMute = usePlayer((s) => s.toggleMute);
  const level = muted ? 0 : volume;
  const Glyph = level === 0 ? SpeakerXIcon : touch || level < 0.5 ? SpeakerLowIcon : SpeakerHighIcon;
  return (
    <div className={cn("flex items-center", touch ? "gap-2" : "gap-1", className)}>
      <IconButton label={muted ? t.player.unmute : t.player.mute} size={touch ? "lg" : "sm"} onClick={toggleMute}>
        <Glyph size={18} />
      </IconButton>
      <Slider
        label={t.player.volume}
        value={level * 100}
        max={100}
        step={5}
        live
        touch={touch}
        onChange={(v) => setVolume(v / 100)}
        valueText={(v) => `${Math.round(v)}%`}
        className={touch ? "flex-1" : "w-24"}
      />
      {touch && <SpeakerHighIcon aria-hidden="true" size={18} className="mx-3 shrink-0 text-fg-2" />}
    </div>
  );
}

export function FavoriteButton({ track, size = "md" }: { track: Track | null; size?: "sm" | "md" | "lg" }) {
  const isFavorite = useLibrary((s) => !!track && s.favorites.some((t) => t.id === track.id));
  const toggle = useLibrary((s) => s.toggleFavorite);
  const t = useT();
  return (
    <IconButton
      label={isFavorite ? t.common.removeFromFavorites : t.common.addToFavorites}
      active={isFavorite}
      size={size}
      disabled={!track}
      onClick={() => track && void toggle(track)}
    >
      <HeartIcon size={size === "lg" ? 24 : 19} weight={isFavorite ? "fill" : "regular"} />
    </IconButton>
  );
}

/** Audio / Video switch, as two icons. For songs, Video plays the song's music video when YouTube has one. */
export function ModeSwitch({ className }: { className?: string }) {
  const t = useT();
  const preferVideo = usePlayer((s) => s.preferVideo);
  const setPreferVideo = usePlayer((s) => s.setPreferVideo);
  const quality = usePlayer((s) => s.quality);
  const setQuality = usePlayer((s) => s.setQuality);
  const showingVideo = usePlayer((s) => s.mediaKind === "video");
  if (!capabilities.video) return null;

  const seg = (on: boolean) =>
    cn(
      "grid size-9 place-items-center rounded-full transition-colors duration-200",
      on ? "bg-surface-4 text-fg shadow-[inset_0_1px_0_var(--highlight)]" : "text-fg-2 hover:text-fg",
    );

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div role="radiogroup" aria-label={t.player.mode} className="flex rounded-full bg-surface-1 p-1 ring-1 ring-line">
        <button
          type="button"
          role="radio"
          aria-checked={!preferVideo}
          aria-label={t.player.audio}
          title={t.player.audio}
          className={seg(!preferVideo)}
          onClick={() => setPreferVideo(false)}
        >
          <MusicNotesIcon size={17} />
        </button>
        <button
          type="button"
          role="radio"
          aria-checked={preferVideo}
          aria-label={t.player.video}
          className={seg(preferVideo)}
          onClick={() => setPreferVideo(true)}
          title={t.player.watchClip}
        >
          <VideoCameraIcon size={17} />
        </button>
      </div>
      {showingVideo && capabilities.hdVideo && (
        <button
          type="button"
          onClick={() => setQuality(quality === "sd" ? "hd" : "sd")}
          title={quality === "sd" ? t.player.toHd : t.player.toSd}
          className={cn(
            "h-9 rounded-full px-3 font-mono text-[12px] font-semibold ring-1 transition-colors",
            quality === "hd" ? "bg-accent-soft text-accent-text ring-accent/40" : "text-fg-2 ring-line hover:text-fg",
          )}
        >
          {quality === "hd" ? "HD" : "SD"}
        </button>
      )}
    </div>
  );
}
