"use client";
import { useEffect, useRef } from "react";

function getColor(cls: string, prop: string): string {
  if (typeof window === "undefined") return "";
  const el = document.createElement("div");
  el.className = cls;
  el.style.cssText = "position:absolute;visibility:hidden";
  document.body.appendChild(el);
  const c = getComputedStyle(el).getPropertyValue(prop).trim();
  document.body.removeChild(el);
  return c;
}

export default function CalendarApp() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const primary = getColor("text-primary-500", "color");
    const warning = getColor("text-warning-500", "color");
    const danger = getColor("text-danger-500", "color");
    const info = getColor("text-info-500", "color");

    const y = new Date().getFullYear();
    const m = String(new Date().getMonth() + 1).padStart(2, "0");
    const nm = String(new Date().getMonth() + 2).padStart(2, "0");

    const events = [
      { title: "Tech Conference", start: `${y}-${m}-07`, end: `${y}-${m}-10`, backgroundColor: info, borderColor: info },
      { groupId: "123", title: "Meeting 1", start: `${y}-${m}-21T16:00:00`, backgroundColor: warning, borderColor: warning },
      { groupId: "123", title: "Meeting 2", start: `${y}-${m}-24T16:00:00`, backgroundColor: danger, borderColor: danger },
      { title: "Developers Seminar", start: `${y}-${m}-04T10:30:00`, end: `${y}-${m}-04T13:30:00`, backgroundColor: primary, borderColor: primary },
      { title: "John Doe Birthday", start: `${y}-${m}-05T07:00:00`, backgroundColor: warning, borderColor: warning },
      { title: "Website Launch", start: `${y}-${nm}-08`, backgroundColor: primary, borderColor: primary },
      { title: "Project #p-293 Discussion", start: `${y}-${m}-25T10:30:00`, backgroundColor: primary, borderColor: primary },
      { title: "Business trip to New Delhi", start: `${y}-${m}-26T10:30:00`, end: `${y}-${m}-28T13:30:00`, backgroundColor: primary, borderColor: primary },
    ];

    let calendar: any;
    Promise.all([
      import("@fullcalendar/core"),
      import("@fullcalendar/daygrid"),
      import("@fullcalendar/interaction"),
    ]).then(([{ Calendar }, dayGridPlugin, interactionPlugin]) => {
      if (!ref.current) return;
      calendar = new Calendar(ref.current, {
        plugins: [(dayGridPlugin as any).default ?? dayGridPlugin, (interactionPlugin as any).default ?? interactionPlugin],
        events,
        headerToolbar: { right: "prev,next today", left: "title", center: "" },
        initialView: "dayGridMonth",
        buttonText: { today: "This Month", month: "Month", week: "Week", day: "Day", prev: "❮", next: "❯" },
        dayMaxEvents: true,
        editable: true,
        droppable: true,
      });
      calendar.render();
    });

    return () => calendar?.destroy();
  }, []);

  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <div className="px-4 lg:px-6 xl:px-12 py-4">
        <h4 className="text-2xl font-semibold">Events Calendar</h4>
      </div>
      <div className="content pb-4 px-4 lg:px-6 xl:px-12">
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-card border border-gray-200 dark:border-gray-900 p-4">
          <div ref={ref} />
        </div>
      </div>
    </div>
  );
}
