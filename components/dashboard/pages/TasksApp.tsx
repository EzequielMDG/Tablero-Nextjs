"use client";
import { useEffect, useRef } from "react";

type Task = {
  id: number;
  title: string;
  borderColor: string;
  labels: { text: string; color: string }[];
  avatars: string[];
  comments: number;
  attachments: number;
  dropdown: { icon: string; label: string }[];
};

const IN_PROGRESS: Task[] = [
  {
    id: 1,
    title: "Design new dashboard UI",
    borderColor: "border-t-primary-500",
    labels: [{ text: "UI Design", color: "bg-primary-100 text-primary-600" }],
    avatars: ["/dashboard-img/avatars/w1.jpg", "/dashboard-img/avatars/m2.jpg"],
    comments: 4, attachments: 2,
    dropdown: [{ icon: "icon-[tabler--edit]", label: "Edit" }, { icon: "icon-[tabler--trash]", label: "Delete" }],
  },
  {
    id: 2,
    title: "Build REST API endpoints for users module",
    borderColor: "border-t-warning-500",
    labels: [
      { text: "Backend", color: "bg-warning-100 text-warning-600" },
      { text: "API", color: "bg-info-100 text-info-600" },
    ],
    avatars: ["/dashboard-img/avatars/m3.jpg"],
    comments: 2, attachments: 1,
    dropdown: [{ icon: "icon-[tabler--edit]", label: "Edit" }, { icon: "icon-[tabler--trash]", label: "Delete" }],
  },
];

function TaskCard({ task }: { task: Task }) {
  return (
    <div className="task-card bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-md shadow-sm p-4 mb-3 cursor-grab active:cursor-grabbing">
      <div className={`-m-4 mb-3 rounded-t-md border-t-4 ${task.borderColor} pt-4 px-4`}>
        <div className="flex items-start justify-between mb-2">
          <div className="flex flex-wrap gap-1">
            {task.labels.map((l) => (
              <span key={l.text} className={`text-xs px-2 py-0.5 rounded-md font-medium ${l.color}`}>{l.text}</span>
            ))}
          </div>
          <div className="relative ml-2">
            <button data-bs-toggle="dropdown" className="w-6 h-6 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full">
              <span className="icon-[carbon--overflow-menu-vertical] text-lg" />
            </button>
            <div className="dropdown-menu min-w-28 py-2 hidden [&.show]:block">
              {task.dropdown.map((d) => (
                <a key={d.label} href="#!" className="dropdown-item">
                  <span className={`${d.icon} text-lg`} /> {d.label}
                </a>
              ))}
            </div>
          </div>
        </div>
        <p className="font-medium text-gray-800 dark:text-gray-100 mb-3">{task.title}</p>
      </div>
      <div className="flex items-center justify-between mt-2">
        <div className="flex -space-x-2">
          {task.avatars.map((a, i) => (
            <img key={i} src={a} className="w-7 h-7 rounded-full ring-2 ring-white dark:ring-gray-900" alt="" />
          ))}
        </div>
        <div className="flex items-center text-sm text-gray-400 space-x-3">
          <span className="flex items-center gap-1">
            <span className="icon-[tabler--message-circle] text-base" /> {task.comments}
          </span>
          <span className="flex items-center gap-1">
            <span className="icon-[tabler--paperclip] text-base" /> {task.attachments}
          </span>
        </div>
      </div>
    </div>
  );
}

function Column({ id, icon, label, color, tasks }: { id: string; icon: string; label: string; color: string; tasks: Task[] }) {
  return (
    <div className="shrink-0 w-80">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className={`${icon} text-xl ${color}`} />
          <span className="font-semibold">{label}</span>
          <span className="text-sm text-gray-400 ml-1">({tasks.length})</span>
        </div>
        <button type="button" className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
          <span className="icon-[tabler--plus]" />
        </button>
      </div>
      <div id={id} className="min-h-20">
        {tasks.map((t) => <TaskCard key={t.id} task={t} />)}
      </div>
      <button type="button" className="w-full mt-1 py-2 text-sm text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 flex items-center justify-center gap-1 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-md transition-all">
        <span className="icon-[tabler--plus]" /> New Task
      </button>
    </div>
  );
}

export default function TasksApp() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const inProgress = el.querySelector("#in-progress") as HTMLElement;
    const pending = el.querySelector("#pending") as HTMLElement;
    const done = el.querySelector("#done") as HTMLElement;
    if (!inProgress || !pending || !done) return;

    let drake: any;
    import("dragula").then((mod) => {
      const dragula = (mod.default ?? mod) as any;
      drake = dragula([inProgress, pending, done], {
        moves: (el: HTMLElement) => el.classList.contains("task-card"),
      });
    });
    return () => drake?.destroy();
  }, []);

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Toolbar */}
      <div className="shrink-0 px-4 lg:px-6 xl:px-12 py-3 border-b border-gray-100 dark:border-black bg-white dark:bg-gray-900">
        <div className="flex flex-wrap items-center gap-3">
          <div className="shrink-0">
            <select className="border border-gray-200 dark:border-gray-700 rounded-md text-sm px-3 py-2 bg-white dark:bg-gray-900 focus:outline-none focus:border-primary-500">
              <option value="">Priority</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Labels:</span>
            {[
              { color: "bg-danger-500", label: "Bug" },
              { color: "bg-warning-500", label: "Feature" },
              { color: "bg-primary-500", label: "Enhancement" },
            ].map((l) => (
              <span key={l.label} className="flex items-center gap-1.5 text-sm">
                <span className={`w-2.5 h-2.5 rounded-full inline-block ${l.color}`} /> {l.label}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-1 ml-2">
            <span className="text-sm text-gray-500">Teams:</span>
            <div className="flex -space-x-2">
              {["/dashboard-img/avatars/w1.jpg", "/dashboard-img/avatars/m2.jpg", "/dashboard-img/avatars/w2.jpg"].map((a, i) => (
                <img key={i} src={a} className="w-7 h-7 rounded-full ring-2 ring-white dark:ring-gray-900" alt="" />
              ))}
            </div>
          </div>
          <div className="relative ml-auto">
            <span className="absolute left-0 top-1/2 -translate-y-1/2 pl-3 pointer-events-none text-gray-400">
              <span className="icon-[tabler--search]" />
            </span>
            <input type="text" placeholder="Search tasks..." className="border border-gray-200 dark:border-gray-700 rounded-md text-sm pl-9 pr-4 py-2 bg-white dark:bg-gray-900 focus:outline-none focus:border-primary-500" />
          </div>
        </div>
      </div>

      {/* Kanban board */}
      <div ref={ref} className="flex-1 overflow-x-auto overflow-y-hidden p-4 lg:px-6 xl:px-12">
        <div className="flex gap-4 h-full min-h-0">
          <Column id="in-progress" icon="icon-[tabler--loader]" label="In Progress" color="text-primary-500" tasks={IN_PROGRESS} />
          <Column id="pending" icon="icon-[tabler--clock]" label="Pending" color="text-warning-500" tasks={[]} />
          <Column id="done" icon="icon-[tabler--circle-check]" label="Done" color="text-success-500" tasks={[]} />
        </div>
      </div>
    </div>
  );
}
