import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "../App";
import { demoReducer, initialState } from "../engine/reducer";
import { createSnapshots } from "../engine/snapshots";
import { readiness } from "../data/readiness";

afterEach(() => vi.useRealTimers());

describe("playback reducer", () => {
  it("starts on readiness, first step, paused", () => {
    expect(initialState()).toMatchObject({ workflowId: "readiness", stepIndex: 0, playing: false, selectedEvidenceId: "IR-SPEC-01" });
  });
  it("steps exactly once, clamps boundaries and pauses", () => {
    let state = initialState();
    expect(demoReducer(state, { type: "previous" }).stepIndex).toBe(0);
    state = demoReducer(state, { type: "toggle" });
    state = demoReducer(state, { type: "next" });
    expect(state).toMatchObject({ stepIndex: 1, playing: false });
    state = { ...state, stepIndex: 5 };
    expect(demoReducer(state, { type: "next" }).stepIndex).toBe(5);
  });
  it("removes terminal review state when navigating backward", () => {
    const state = demoReducer({ ...initialState(), stepIndex: 5 }, { type: "previous" });
    expect(createSnapshots(readiness)[state.stepIndex].reviewState).toBe("not-ready");
  });
  it("reset restores active workflow and initial selection", () => {
    const state = demoReducer({ ...initialState("settlement"), stepIndex: 4, selectedEvidenceId: "ADJ-202", playing: true }, { type: "reset" });
    expect(state).toEqual(initialState("settlement"));
  });
  it("replays from step one and stops on the terminal stage", () => {
    let state = demoReducer({ ...initialState(), stepIndex: 5 }, { type: "toggle" });
    expect(state).toMatchObject({ stepIndex: 0, playing: true });
    for (let i = 0; i < 10; i++) state = demoReducer(state, { type: "tick" });
    expect(state).toMatchObject({ stepIndex: 5, playing: false });
  });
  it("inspection pauses without changing progress; switching resets", () => {
    const state = demoReducer({ ...initialState(), stepIndex: 3, playing: true }, { type: "select", evidenceId: "TEST-101" });
    expect(state).toMatchObject({ stepIndex: 3, playing: false, selectedEvidenceId: "TEST-101" });
    expect(demoReducer(state, { type: "switch", workflowId: "change" })).toEqual(initialState("change"));
  });
  it("opening either dialog pauses and prevents stale ticks", () => {
    for (const dialog of ["discussion", "sources"] as const) {
      const state = demoReducer({ ...initialState(), playing: true }, { type: "dialog", dialog, open: true });
      expect(state.playing).toBe(false);
      expect(demoReducer(state, { type: "tick" })).toEqual(state);
      expect(demoReducer(state, { type: "toggle" })).toEqual(state);
    }
  });
});

describe("interactive UI", () => {
  it("advances every 1.8 seconds, cancels timers on inspection and stops at six", () => {
    vi.useFakeTimers();
    const { unmount } = render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    act(() => vi.advanceTimersByTime(1799));
    expect(screen.getByText("Step 1 of 6")).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(1));
    expect(screen.getByText("Step 2 of 6")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /IR-TEST-01/ }));
    expect(screen.getByRole("button", { name: "Play" })).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(3600));
    expect(screen.getByText("Step 2 of 6")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    for (let i = 0; i < 4; i++) act(() => vi.advanceTimersByTime(1800));
    expect(screen.getByText("Ready for human review")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Replay" })).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(9000));
    expect(screen.getByText("Step 6 of 6")).toBeInTheDocument();
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
  it("supports keyboard tabs, playback, reset, and evidence inspection", async () => {
    const user = userEvent.setup();
    render(<App />);
    const readinessTab = screen.getByRole("tab", { name: "Integration readiness" });
    readinessTab.focus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Settlement exceptions" })).toHaveFocus();
    expect(screen.getByText("Step 1 of 6")).toBeInTheDocument();
    await user.keyboard("{End}");
    expect(screen.getByRole("tab", { name: /Change impact/ })).toHaveAttribute("aria-selected", "true");
    await user.keyboard("{Home}");
    screen.getByRole("button", { name: "Next" }).focus();
    await user.keyboard("{Enter}");
    expect(screen.getByText("Step 2 of 6")).toBeInTheDocument();
    screen.getByRole("button", { name: /IR-TEST-01/ }).focus();
    await user.keyboard(" ");
    expect(screen.getByRole("heading", { name: "Test results" })).toBeInTheDocument();
    screen.getByRole("button", { name: "Reset" }).focus();
    await user.keyboard("{Enter}");
    expect(screen.getByText("Step 1 of 6")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Approved specification" })).toBeInTheDocument();
  });
  it("gates findings, supports missing links, and removes terminal state on Previous", () => {
    render(<App />);
    expect(screen.queryByText("Required fields accepted", { selector: "h3" })).not.toBeInTheDocument();
    const next = screen.getByRole("button", { name: "Next" });
    for (let i = 0; i < 3; i++) fireEvent.click(next);
    expect(screen.getByText("Timeout retry bounded", { selector: "h3" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Inspect missing IR-MISSING/ }));
    expect(screen.getByRole("heading", { name: "Evidence missing" })).toBeInTheDocument();
    expect(screen.getByText("Step 4 of 6")).toBeInTheDocument();
    fireEvent.click(next); fireEvent.click(next);
    expect(next).toBeDisabled();
    expect(screen.getByText("Ready for human review")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Previous" }));
    expect(screen.queryByText("Ready for human review")).not.toBeInTheDocument();
  });
  it("opens only the three discovery questions, traps focus, and restores it", async () => {
    const user = userEvent.setup();
    render(<App />);
    const trigger = screen.getByRole("button", { name: "Let’s discuss" });
    await user.click(trigger);
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getAllByRole("listitem")).toHaveLength(3);
    const close = within(dialog).getByRole("button", { name: "Close Let’s discuss" });
    close.focus();
    await user.tab(); expect(close).toHaveFocus();
    await user.tab({ shift: true }); expect(close).toHaveFocus();
    fireEvent(dialog, new Event("cancel", { cancelable: true }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });
  it("separates public research, assumptions, and synthetic evidence", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Sources & assumptions" }));
    const dialog = screen.getByRole("dialog");
    for (const name of ["Public research", "Assumptions", "Synthetic demo evidence"]) {
      expect(within(dialog).getByRole("heading", { name })).toBeInTheDocument();
    }
    expect(within(dialog).queryByRole("textbox")).not.toBeInTheDocument();
  });
});
