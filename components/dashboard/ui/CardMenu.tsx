type Props = {
  items?: string[];
};

export default function CardMenu({ items = ["View report", "Download report", "Email report"] }: Props) {
  return (
    <div className="relative">
      <button
        className="hover:bg-primary-500 hover:text-white rounded-full w-8 h-8 inline-flex items-center justify-center"
        data-bs-toggle="dropdown"
      >
        <span className="icon-[carbon--overflow-menu-vertical] text-lg" />
      </button>
      <div className="dropdown-menu min-w-32 py-2 hidden [&.show]:block">
        {items.map((item) => (
          <a key={item} href="#!" className="dropdown-item">{item}</a>
        ))}
      </div>
    </div>
  );
}
