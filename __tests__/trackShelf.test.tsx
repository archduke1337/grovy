import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { TrackShelf } from "@/app/components/TrackShelf";
import type { Song } from "@/app/types/song";

const song = (id: string, title: string): Song => ({
  id,
  title,
  url: `/api/stream?id=${id}`,
  artist: `Artist ${id}`,
  genre: "Test",
});

const shelfProps = {
  title: "Trending now",
  subtitle: "What people are playing",
  icon: () => <span />,
  onPlay: () => {},
  onFavorite: () => {},
  isFavorite: () => false,
};

describe("TrackShelf", () => {
  it("renders nothing when there is nothing to show", () => {
    const { container } = render(<TrackShelf {...shelfProps} songs={[]} />);
    expect(container.innerHTML).toBe("");
  });

  it("gives every track its own play button with an accessible name", () => {
    const songs = [song("a", "First"), song("b", "Second")];
    render(<TrackShelf {...shelfProps} songs={songs} />);

    expect(screen.getByRole("button", { name: "Play First by Artist a" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Play Second by Artist b" })).toBeTruthy();
  });

  it("plays the shelf from the index that was clicked", () => {
    const onPlay = vi.fn();
    const songs = [song("a", "First"), song("b", "Second"), song("c", "Third")];

    render(<TrackShelf {...shelfProps} songs={songs} onPlay={onPlay} />);
    fireEvent.click(screen.getByRole("button", { name: "Play Second by Artist b" }));

    expect(onPlay).toHaveBeenCalledWith(songs, 1);
  });

  it("keeps the favourite control separate from the play button", () => {
    // A button nested inside a button is invalid HTML and unreachable by
    // keyboard, so these must be siblings.
    render(<TrackShelf {...shelfProps} songs={[song("a", "First")]} />);

    const play = screen.getByRole("button", { name: "Play First by Artist a" });
    const favourite = screen.getByRole("button", { name: "Add First to favourites" });

    expect(play.contains(favourite)).toBe(false);
    expect(favourite.getAttribute("aria-pressed")).toBe("false");
  });

  it("reflects whether a track is already a favourite", () => {
    const onFavorite = vi.fn();
    const songs = [song("a", "First")];

    render(
      <TrackShelf
        {...shelfProps}
        songs={songs}
        onFavorite={onFavorite}
        isFavorite={(id) => id === "a"}
      />,
    );

    const favourite = screen.getByRole("button", { name: "Remove First from favourites" });
    expect(favourite.getAttribute("aria-pressed")).toBe("true");

    fireEvent.click(favourite);
    expect(onFavorite).toHaveBeenCalledWith(songs[0]);
  });

  it("labels the scroll region for screen readers", () => {
    render(<TrackShelf {...shelfProps} songs={[song("a", "First")]} />);
    expect(
      screen.getByRole("group", { name: "Trending now, scroll horizontally to see more" }),
    ).toBeTruthy();
  });
});
