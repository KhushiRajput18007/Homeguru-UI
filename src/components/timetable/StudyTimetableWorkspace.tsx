"use client";

import { useMemo, useRef, useState } from "react";
import {
  EventCalendar,
  type EventCalendarApi,
  type EventCalendarRenderEventProps,
} from "@/components/reui/event-calendar/event-calendar";
import { EventCalendarContent } from "@/components/reui/event-calendar/event-calendar-content";
import {
  EventCalendarNav,
  EventCalendarToolbar,
} from "@/components/reui/event-calendar/event-calendar-nav";
import type {
  CalendarEvent,
  EventCalendarOccurrence,
  EventCalendarSlotDraft,
} from "@/components/reui/event-calendar/event-calendar-types";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  addDays,
  addMinutes,
  format,
  setHours,
  startOfDay,
  startOfWeek,
} from "date-fns";
import {
  BookOpen,
  CalendarDays,
  Check,
  Clock,
  FileText,
  GraduationCap,
  ListIcon,
  PlusIcon,
  Timer,
  Trash2,
  X,
} from "lucide-react";

const STUDY_SUBJECTS = {
  maths: { label: "Maths & Science", color: "#d9911e", code: "MS" },
  languages: { label: "Languages", color: "#0EA5E9", code: "LG" },
  exam: { label: "Exam & PYQs", color: "#EA580C", code: "EX" },
  coding: { label: "Coding & Music", color: "#10B981", code: "CM" },
  revision: { label: "Revision", color: "#F59E0B", code: "RV" },
} as const;

type SubjectCategory = keyof typeof STUDY_SUBJECTS;

interface StudyEventData {
  subject: string;
  topic: string;
  initials: string;
  category: SubjectCategory;
  isTutorSession?: boolean;
  done?: boolean;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase() || "HG";
}

function buildInitialStudySchedule(anchor: Date): CalendarEvent<StudyEventData>[] {
  const weekStart = startOfWeek(anchor, { weekStartsOn: 1 });
  const slot = (
    id: string,
    dayOffset: number,
    hour: number,
    minute: number,
    durationMins: number,
    subject: string,
    topic: string,
    category: SubjectCategory,
    isTutorSession = false,
    done = false
  ): CalendarEvent<StudyEventData> => {
    const day = addDays(weekStart, dayOffset);
    const start = addMinutes(setHours(startOfDay(day), hour), minute);
    return {
      id,
      title: subject,
      start,
      end: addMinutes(start, durationMins),
      color: STUDY_SUBJECTS[category].color,
      data: {
        subject,
        topic,
        initials: getInitials(subject),
        category,
        isTutorSession,
        done,
      },
    };
  };

  return [
    slot("s1", 0, 9, 0, 60, "Mathematics", "Quadratic Equations & NCERT", "maths", true, true),
    slot("s2", 0, 11, 30, 45, "English", "Comprehension & Writing", "languages", false, true),
    slot("s3", 1, 10, 0, 60, "Physics", "Optics & Numericals", "maths", false, false),
    slot("s4", 1, 15, 0, 60, "Python Coding", "Functions & Mini Project", "coding", true, false),
    slot("s5", 2, 9, 30, 60, "Chemistry", "Organic Mechanisms", "maths", true, false),
    slot("s6", 2, 14, 0, 60, "JEE / Board PYQs", "Timed 30-Question Drill", "exam", false, false),
    slot("s7", 3, 10, 0, 60, "Biology", "NCERT Diagrams & Recall", "maths", false, false),
    slot("s8", 3, 16, 0, 45, "Guitar Practice", "Chord Transitions", "coding", true, false),
    slot("s9", 4, 11, 0, 60, "French", "Speaking & Vocabulary", "languages", false, false),
    slot("s10", 4, 15, 30, 60, "Weekly Revision", "Formula Flashcards", "revision", false, false),
    slot("s11", 5, 10, 0, 90, "Full Mock Test", "Timed Exam Simulation", "exam", false, false),
    slot("s12", 6, 11, 0, 60, "Error Log Review", "Weak Chapter Recap", "revision", false, false),
  ];
}

function renderStudyChip({
  occurrence,
  segment,
}: EventCalendarRenderEventProps<StudyEventData>) {
  const data = occurrence.event.data;
  if (!data) return undefined;
  const minutes = (segment.endMin ?? 0) - (segment.startMin ?? 0);

  return (
    <span className="flex h-full w-full min-w-0 flex-col justify-start gap-0.5">
      <span className="flex min-w-0 items-center gap-1.5">
        <span className="size-5 shrink-0 rounded-full bg-(--ec-event-color)/20 text-[9px] font-bold text-(--ec-event-color) flex items-center justify-center">
          {data.initials}
        </span>
        <span
          className={`truncate font-semibold text-xs ${
            data.done ? "line-through opacity-60" : ""
          }`}
        >
          {data.subject}
        </span>
        {data.isTutorSession && (
          <GraduationCap className="size-3 shrink-0 text-(--ec-event-color)" />
        )}
      </span>
      {data.topic && minutes >= 45 && (
        <span className="truncate ps-[1.625rem] text-[11px] font-medium text-(--ec-event-color)">
          {data.topic}
        </span>
      )}
    </span>
  );
}

interface SessionEditor {
  id?: string;
  start: Date;
  end: Date;
  subject: string;
  topic: string;
  category: SubjectCategory;
  isTutorSession: boolean;
  done: boolean;
}

export default function StudyTimetableWorkspace() {
  const initialEvents = useMemo(() => buildInitialStudySchedule(new Date()), []);
  const [eventsList, setEventsList] =
    useState<CalendarEvent<StudyEventData>[]>(initialEvents);
  const [editor, setEditor] = useState<SessionEditor | null>(null);
  const apiRef = useRef<EventCalendarApi<StudyEventData> | null>(null);
  const counter = useRef(100);

  const totalSessions = eventsList.length;
  const completedSessions = eventsList.filter((e) => e.data?.done).length;
  const tutorSessions = eventsList.filter((e) => e.data?.isTutorSession).length;
  const totalMinutes = eventsList.reduce(
    (acc, e) => acc + Math.max(0, (e.end.getTime() - e.start.getTime()) / 60000),
    0
  );

  // Drag across an open time slot to create a study session
  const handleSelectSlot = (slot: EventCalendarSlotDraft) => {
    setEditor({
      start: slot.start,
      end: slot.end,
      subject: "",
      topic: "",
      category: "maths",
      isTutorSession: false,
      done: false,
    });
  };

  // Block overlapping bookings
  const canBookSlot = (slot: EventCalendarSlotDraft) => {
    const api = apiRef.current;
    if (!api) return true;
    return api.findOverlapping({ start: slot.start, end: slot.end }).length === 0;
  };

  // Toolbar quick-add button finds next open 60-min slot today
  const addQuickSession = () => {
    const api = apiRef.current;
    const base = startOfDay(new Date());
    for (let mins = 9 * 60; mins + 60 <= 20 * 60; mins += 30) {
      const start = addMinutes(base, mins);
      const end = addMinutes(start, 60);
      if (!api || api.findOverlapping({ start, end }).length === 0) {
        setEditor({
          start,
          end,
          subject: "",
          topic: "",
          category: "maths",
          isTutorSession: false,
          done: false,
        });
        api?.goTo(start);
        return;
      }
    }
  };

  const handleEventClick = (occ: EventCalendarOccurrence<StudyEventData>) => {
    const ev = occ.event;
    setEditor({
      id: ev.id,
      start: occ.start,
      end: occ.end,
      subject: ev.data?.subject || ev.title,
      topic: ev.data?.topic || "",
      category: ev.data?.category || "maths",
      isTutorSession: Boolean(ev.data?.isTutorSession),
      done: Boolean(ev.data?.done),
    });
  };

  const handleSaveSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editor || !editor.subject.trim()) return;

    const data: StudyEventData = {
      subject: editor.subject.trim(),
      topic: editor.topic.trim(),
      initials: getInitials(editor.subject),
      category: editor.category,
      isTutorSession: editor.isTutorSession,
      done: editor.done,
    };

    const color = STUDY_SUBJECTS[editor.category].color;

    if (editor.id) {
      apiRef.current?.updateEvent(editor.id, {
        title: data.subject,
        start: editor.start,
        end: editor.end,
        color,
        data,
      });
      setEventsList((prev) =>
        prev.map((ev) =>
          ev.id === editor.id
            ? { ...ev, title: data.subject, start: editor.start, end: editor.end, color, data }
            : ev
        )
      );
    } else {
      const newId = `study-${counter.current++}`;
      const newEvent: CalendarEvent<StudyEventData> = {
        id: newId,
        title: data.subject,
        start: editor.start,
        end: editor.end,
        color,
        data,
      };
      apiRef.current?.addEvent(newEvent);
      setEventsList((prev) => [...prev, newEvent]);
    }
    setEditor(null);
  };

  const handleDeleteSession = (id: string) => {
    apiRef.current?.removeEvent(id);
    setEventsList((prev) => prev.filter((ev) => ev.id !== id));
    setEditor(null);
  };

  return (
    <TooltipProvider>
      <main
        style={{
          fontFamily: "Matter, sans-serif",
          background: "#ffffff",
          minHeight: "100vh",
          padding: "108px 16px 64px",
        }}
      >
        <div className="mx-auto w-full max-w-[1320px] flex flex-col gap-5">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 px-1">
            <div>
              <div className="inline-flex items-center gap-2 mb-2">
                <span className="w-6 h-6 rounded-full bg-[#fdf1d8] border border-[#e4e1dd] flex items-center justify-center text-[#231c26]">
                  <CalendarDays className="w-3.5 h-3.5" />
                </span>
                <span className="text-[11px] font-semibold tracking-[2.5px] uppercase text-[#666]">
                  HomeGuru Study Planner
                </span>
              </div>
              <h1
                style={{
                  fontFamily: "'Season Mix', Georgia, serif",
                  fontSize: "clamp(26px, 3.6vw, 40px)",
                  color: "#231c26",
                  margin: 0,
                  fontWeight: 400,
                  lineHeight: 1.12,
                }}
              >
                Your Weekly <span style={{ color: "#231c26" }}>Study Timetable</span>
              </h1>
            </div>

            <div className="flex items-center gap-2.5">
              <a
                href="/focus-time"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#e4e1dd] text-xs font-semibold text-[#231c26] no-underline hover:bg-[#ffffff]"
              >
                <Timer className="w-3.5 h-3.5 text-[#231c26]" />
                Focus Studio
              </a>
              <a
                href="/find-tutor"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#231c26] text-white text-xs font-semibold no-underline"
              >
                <GraduationCap className="w-3.5 h-3.5" />
                Book 1-on-1 Tutor
              </a>
            </div>
          </div>

          {/* 4 Clean KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              {
                label: "Total Sessions",
                sub: "Scheduled this week",
                value: `${totalSessions}`,
                badge: "Active",
              },
              {
                label: "Completed",
                sub: `${completedSessions} of ${totalSessions} done`,
                value: `${
                  totalSessions > 0
                    ? Math.round((completedSessions / totalSessions) * 100)
                    : 0
                }%`,
                badge: "On track",
              },
              {
                label: "1-on-1 Tutor Classes",
                sub: "Live sessions",
                value: `${tutorSessions}`,
                badge: "Verified",
              },
              {
                label: "Planned Study Hours",
                sub: "Weekly target",
                value: `${(totalMinutes / 60).toFixed(1)}h`,
                badge: "Balanced",
              },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-2xl bg-white border border-[#e4e1dd] px-4 py-3.5"
              >
                <p className="text-xs font-medium text-[#5d5562] m-0">
                  {kpi.label}
                </p>
                <p className="text-[11px] text-[#8c8591] m-0 mt-0.5">
                  {kpi.sub}
                </p>
                <div className="flex items-baseline justify-between mt-2">
                  <span
                    className="text-2xl text-[#231c26]"
                    style={{ fontFamily: "'Season Mix', Georgia, serif" }}
                  >
                    {kpi.value}
                  </span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#fdf1d8] text-[#231c26]">
                    {kpi.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* ReUI EventCalendar Card */}
          <Card className="w-full py-0 border-[#e4e1dd] shadow-[0_12px_40px_rgba(0,0,0,0.04)] overflow-hidden">
            <CardContent className="p-0">
              <EventCalendar
                defaultEvents={initialEvents}
                defaultView="week"
                dayStartHour={8}
                dayEndHour={21}
                interval={30}
                snapDuration={15}
                apiRef={apiRef}
                renderEvent={renderStudyChip}
                onSelectSlot={handleSelectSlot}
                canSelectSlot={canBookSlot}
                onEventClick={handleEventClick}
                interactions={{ drag: true, resize: true, selectSlot: true }}
                className="h-[640px] w-full"
              >
                <div className="flex flex-wrap items-center gap-2 pe-3 border-b border-[#F1F5F9]">
                  <EventCalendarNav className="min-w-0 flex-1" />
                  <EventCalendarToolbar>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => apiRef.current?.setView("agenda")}
                    >
                      <ListIcon className="size-4" aria-hidden="true" />
                      Agenda
                    </Button>
                    <Button
                      size="sm"
                      onClick={addQuickSession}
                      className="bg-[#231c26] hover:bg-[#4A38BD] text-white"
                    >
                      <PlusIcon className="size-4" aria-hidden="true" />
                      New study session
                    </Button>
                  </EventCalendarToolbar>
                </div>
                <EventCalendarContent />
              </EventCalendar>
              <p className="text-muted-foreground border-t px-4 py-3 text-xs m-0 bg-[#ffffff]">
                Drag across any open time slot to schedule a study session, or drag &amp; resize
                existing blocks to reschedule. Overlapping slots are automatically blocked.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Clean Session Editor Modal */}
        {editor && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(17,17,17,0.32)", backdropFilter: "blur(4px)" }}
            onClick={() => setEditor(null)}
          >
            <div
              className="w-full max-w-[400px] rounded-2xl bg-white shadow-2xl border border-[#e4e1dd] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-[#231c26] text-white px-4 py-2.5 flex items-center justify-between">
                <span className="text-xs font-semibold">
                  {editor.id ? "Edit Study Session" : "New Study Session"}
                </span>
                <button
                  type="button"
                  onClick={() => setEditor(null)}
                  className="p-1 rounded-md bg-white/20 hover:bg-white/30 border-0 text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <form onSubmit={handleSaveSession} className="p-4 flex flex-col gap-3">
                <div className="flex items-center gap-2.5 pb-2.5 border-b border-[#F4F4F5]">
                  <BookOpen className="w-4 h-4 text-[#8c8591] shrink-0" />
                  <input
                    type="text"
                    required
                    autoFocus
                    placeholder="Subject (e.g., Mathematics, Physics, Python)"
                    value={editor.subject}
                    onChange={(e) =>
                      setEditor({ ...editor, subject: e.target.value })
                    }
                    className="w-full text-sm font-semibold text-[#231c26] border-0 outline-none bg-transparent"
                  />
                </div>

                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#F4F4F5] text-xs text-[#5d5562]">
                  <span className="inline-flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#8c8591]" />
                    {format(editor.start, "EEE, MMM d • h:mm a")} →{" "}
                    {format(editor.end, "h:mm a")}
                  </span>
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editor.isTutorSession}
                      onChange={(e) =>
                        setEditor({ ...editor, isTutorSession: e.target.checked })
                      }
                      className="accent-[#231c26]"
                    />
                    1-on-1 Tutor
                  </label>
                </div>

                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#F4F4F5]">
                  <select
                    value={editor.category}
                    onChange={(e) =>
                      setEditor({
                        ...editor,
                        category: e.target.value as SubjectCategory,
                      })
                    }
                    className="flex-1 text-xs font-medium text-[#3F3F46] border-0 outline-none bg-transparent cursor-pointer"
                  >
                    {Object.entries(STUDY_SUBJECTS).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v.label}
                      </option>
                    ))}
                  </select>

                  {editor.id && (
                    <button
                      type="button"
                      onClick={() => setEditor({ ...editor, done: !editor.done })}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border cursor-pointer"
                      style={{
                        background: editor.done ? "#ECFDF5" : "#fff",
                        borderColor: editor.done ? "#10B981" : "#e4e1dd",
                        color: editor.done ? "#047857" : "#5d5562",
                      }}
                    >
                      <Check className="w-3 h-3" />
                      {editor.done ? "Completed" : "Mark done"}
                    </button>
                  )}
                </div>

                <div className="flex items-start gap-2.5">
                  <FileText className="w-4 h-4 text-[#8c8591] shrink-0 mt-1" />
                  <textarea
                    rows={2}
                    placeholder="Topic or goal (e.g., Quadratic Equations + 15 NCERT problems)"
                    value={editor.topic}
                    onChange={(e) =>
                      setEditor({ ...editor, topic: e.target.value })
                    }
                    className="w-full text-xs text-[#3F3F46] border-0 outline-none resize-none bg-transparent"
                  />
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#F4F4F5]">
                  <div className="flex items-center gap-2">
                    {editor.id && (
                      <button
                        type="button"
                        onClick={() => handleDeleteSession(editor.id!)}
                        className="p-2 rounded-lg text-[#EF4444] hover:bg-[#FEF2F2] bg-transparent border-0 cursor-pointer"
                        title="Delete session"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                    <a
                      href="/focus-time"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#231c26] no-underline px-2 py-1"
                    >
                      <Timer className="w-3.5 h-3.5" />
                      Start Focus
                    </a>
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-[#231c26] hover:bg-[#4A38BD] text-white text-xs font-semibold border-0 cursor-pointer"
                  >
                    Save session
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </TooltipProvider>
  );
}
