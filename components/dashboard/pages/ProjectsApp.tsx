type Project = {
  id: number;
  image: string;
  badge: { text: string; color: string };
  title: string;
  desc: string;
  progress: number;
  progressColor: string;
  avatars: string[];
};

const PROJECTS: Project[] = [
  {
    id: 1, image: "/dashboard-img/900x600/1.jpg",
    badge: { text: "Active", color: "badge-success" },
    title: "Website Redesign", desc: "Complete overhaul of the company website with modern UI and improved UX.",
    progress: 65, progressColor: "bg-success-500",
    avatars: ["/dashboard-img/avatars/w1.jpg", "/dashboard-img/avatars/m2.jpg", "/dashboard-img/avatars/w2.jpg"],
  },
  {
    id: 2, image: "/dashboard-img/900x600/2.jpg",
    badge: { text: "On Hold", color: "badge-warning" },
    title: "Mobile App Development", desc: "Cross-platform mobile application for iOS and Android using React Native.",
    progress: 40, progressColor: "bg-warning-500",
    avatars: ["/dashboard-img/avatars/m3.jpg", "/dashboard-img/avatars/w3.jpg"],
  },
  {
    id: 3, image: "/dashboard-img/900x600/3.jpg",
    badge: { text: "Active", color: "badge-success" },
    title: "CRM Integration", desc: "Integrating third-party CRM tools with the existing dashboard infrastructure.",
    progress: 80, progressColor: "bg-success-500",
    avatars: ["/dashboard-img/avatars/w1.jpg", "/dashboard-img/avatars/m2.jpg", "/dashboard-img/avatars/m3.jpg"],
  },
  {
    id: 4, image: "/dashboard-img/900x600/4.jpg",
    badge: { text: "Active", color: "badge-success" },
    title: "E-Commerce Platform", desc: "Building a full-stack e-commerce solution with inventory and payment gateway.",
    progress: 55, progressColor: "bg-success-500",
    avatars: ["/dashboard-img/avatars/w2.jpg", "/dashboard-img/avatars/m3.jpg"],
  },
  {
    id: 5, image: "/dashboard-img/900x600/5.jpg",
    badge: { text: "On Hold", color: "badge-warning" },
    title: "Analytics Dashboard", desc: "Real-time analytics dashboard with interactive charts and KPI tracking.",
    progress: 30, progressColor: "bg-warning-500",
    avatars: ["/dashboard-img/avatars/w1.jpg", "/dashboard-img/avatars/w3.jpg"],
  },
  {
    id: 6, image: "/dashboard-img/900x600/6.jpg",
    badge: { text: "Active", color: "badge-success" },
    title: "API Gateway Service", desc: "Microservices API gateway to handle authentication, routing and rate limiting.",
    progress: 70, progressColor: "bg-success-500",
    avatars: ["/dashboard-img/avatars/m2.jpg", "/dashboard-img/avatars/w2.jpg", "/dashboard-img/avatars/m3.jpg"],
  },
];

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="card overflow-hidden shadow-card border border-gray-200 dark:border-gray-900">
      <div className="relative overflow-hidden h-44">
        <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
        <span className={`badge ${project.badge.color} absolute top-3 start-3`}>{project.badge.text}</span>
        <div className="absolute top-3 end-3">
          <div className="relative">
            <button data-bs-toggle="dropdown" className="w-8 h-8 flex items-center justify-center bg-white/80 dark:bg-black/50 rounded-full hover:bg-white dark:hover:bg-black">
              <span className="icon-[carbon--overflow-menu-vertical] text-lg" />
            </button>
            <div className="dropdown-menu min-w-36 py-2 hidden [&.show]:block">
              <a href="#!" className="dropdown-item"><span className="icon-[tabler--eye]" /> View</a>
              <a href="/dashboard/projects/overview" className="dropdown-item"><span className="icon-[tabler--chart-bar]" /> Overview</a>
              <a href="#!" className="dropdown-item"><span className="icon-[tabler--edit]" /> Edit</a>
              <a href="#!" className="dropdown-item"><span className="icon-[tabler--trash]" /> Delete</a>
            </div>
          </div>
        </div>
      </div>
      <div className="card-body">
        <h5 className="card-title mb-1">{project.title}</h5>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{project.desc}</p>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-500">Progress</span>
          <span className="text-sm font-medium">{project.progress}%</span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mb-4">
          <div className={`h-1.5 rounded-full ${project.progressColor}`} style={{ width: `${project.progress}%` }} />
        </div>
        <div className="flex items-center justify-between">
          <div className="flex -space-x-2">
            {project.avatars.map((a, i) => (
              <img key={i} src={a} className="w-8 h-8 rounded-full ring-2 ring-white dark:ring-gray-900" alt="" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-title={`Team member ${i + 1}`} />
            ))}
          </div>
          <a href="/dashboard/projects/overview" className="btn btn-sm btn-outline-primary">
            Overview
          </a>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsApp() {
  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <div className="px-4 lg:px-6 xl:px-12 py-4 flex items-center justify-between">
        <h4 className="text-2xl font-semibold">Projects</h4>
        <button type="button" className="btn btn-primary !flex items-center">
          <span className="icon-[tabler--plus] me-1 text-lg" /> New Project
        </button>
      </div>
      <div className="content px-4 lg:px-6 xl:px-12 pb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {PROJECTS.map((p) => <ProjectCard key={p.id} project={p} />)}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-1 mt-6">
          <button className="btn btn-sm btn-outline-secondary" disabled>
            <span className="icon-[tabler--chevron-left]" />
          </button>
          {[1, 2, 3].map((n) => (
            <button key={n} className={`btn btn-sm ${n === 1 ? "btn-primary" : "btn-outline-secondary"}`}>{n}</button>
          ))}
          <button className="btn btn-sm btn-outline-secondary">
            <span className="icon-[tabler--chevron-right]" />
          </button>
        </div>
      </div>
    </div>
  );
}
