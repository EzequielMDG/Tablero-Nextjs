import { Metadata } from "next";

export const metadata: Metadata = { title: "Tables" };

const DATA = [
  { name: "John Brown", position: "Regional Director", age: 45, country: "US" },
  { name: "Jim Green", position: "Developer", age: 27, country: "UK" },
  { name: "Joe Black", position: "Senior Backend Engineer", age: 31, country: "Canada" },
  { name: "Shawn Jacobs", position: "Front end Lead", age: 24, country: "Australia" },
  { name: "Adam Vlahovic", position: "Software Engineer", age: 40, country: "Brazil" },
];

function TableCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden bg-white dark:bg-gray-900 rounded-lg shadow-card border border-gray-200 dark:border-gray-900 mb-4">
      <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
        <h5 className="text-lg font-semibold">{title}</h5>
      </div>
      <div className="overflow-x-auto">{children}</div>
    </div>
  );
}

const TH = ({ children }: { children?: React.ReactNode }) => (
  <th className="px-4 py-3 font-medium">{children}</th>
);

const TD = ({ children, className = "" }: { children?: React.ReactNode; className?: string }) => (
  <td className={`px-4 py-3 ${className}`}>{children}</td>
);

function RowDropdown() {
  return (
    <div className="relative shrink-0">
      <button
        data-bs-toggle="dropdown"
        aria-haspopup="true"
        aria-expanded="false"
        className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-primary-500 hover:text-white transition-all"
      >
        <span className="icon-[carbon--overflow-menu-vertical] text-lg" />
      </button>
      <div className="dropdown-menu min-w-32 py-2 hidden [&.show]:block">
        <a href="#!" className="dropdown-item">Action</a>
        <a href="#!" className="dropdown-item">Another action</a>
        <a href="#!" className="dropdown-item">Something else</a>
      </div>
    </div>
  );
}

export default function TablesPage() {
  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <div className="px-4 lg:px-6 xl:px-12 py-4">
        <h4 className="text-2xl font-semibold">Tables</h4>
      </div>
      <div className="content px-4 lg:px-6 xl:px-12 pb-6">

        {/* Basic */}
        <TableCard title="Basic">
          <table className="border-collapse w-full text-nowrap text-left text-sm">
            <thead className="bg-gray-50 dark:bg-black text-gray-400 border-t border-gray-200 dark:border-gray-800">
              <tr><TH>Name</TH><TH>Position</TH><TH>Age</TH><TH>Country</TH></tr>
            </thead>
            <tbody>
              {DATA.map((r) => (
                <tr key={r.name} className="border-t border-gray-200 dark:border-gray-800">
                  <TD>{r.name}</TD><TD>{r.position}</TD><TD>{r.age}</TD><TD>{r.country}</TD>
                </tr>
              ))}
            </tbody>
          </table>
        </TableCard>

        {/* Bordered */}
        <TableCard title="Bordered">
          <table className="border-collapse border border-e-0 border-b-0 border-s-0 w-full text-nowrap text-left text-sm">
            <thead className="bg-gray-50 dark:bg-black text-gray-400">
              <tr>
                {["Name", "Position", "Age", "Country"].map((h) => (
                  <th key={h} className="border border-gray-200 dark:border-gray-800 px-4 py-3 font-medium first:border-s-0 last:border-e-0">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DATA.map((r) => (
                <tr key={r.name}>
                  {[r.name, r.position, String(r.age), r.country].map((v, i) => (
                    <td key={i} className="border border-gray-200 dark:border-gray-800 px-4 py-3 first:border-s-0 last:border-e-0">{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </TableCard>

        {/* Striped */}
        <TableCard title="Striped">
          <table className="border-collapse w-full text-nowrap text-left text-sm">
            <thead className="bg-gray-50 dark:bg-black text-gray-400 border-t border-gray-200 dark:border-gray-800">
              <tr><TH>Name</TH><TH>Position</TH><TH>Age</TH><TH>Country</TH></tr>
            </thead>
            <tbody>
              {DATA.map((r) => (
                <tr key={r.name} className="even:bg-gray-50 dark:even:bg-gray-800">
                  <TD>{r.name}</TD><TD>{r.position}</TD><TD>{r.age}</TD><TD>{r.country}</TD>
                </tr>
              ))}
            </tbody>
          </table>
        </TableCard>

        {/* Hover */}
        <TableCard title="Hover">
          <table className="border-collapse w-full text-nowrap text-left text-sm">
            <thead className="bg-gray-50 dark:bg-black text-gray-400 border-t border-gray-200 dark:border-gray-800">
              <tr><TH>Name</TH><TH>Position</TH><TH>Age</TH><TH>Country</TH></tr>
            </thead>
            <tbody>
              {DATA.map((r) => (
                <tr key={r.name} className="border-t border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all">
                  <TD>{r.name}</TD><TD>{r.position}</TD><TD>{r.age}</TD><TD>{r.country}</TD>
                </tr>
              ))}
            </tbody>
          </table>
        </TableCard>

        {/* Action Dropdown */}
        <TableCard title="Action Dropdown">
          <table className="border-collapse w-full text-nowrap text-left text-sm">
            <thead className="bg-gray-50 dark:bg-black text-gray-400 border-t border-gray-200 dark:border-gray-800">
              <tr><TH>Name</TH><TH>Position</TH><TH>Age</TH><TH>Country</TH><TH></TH></tr>
            </thead>
            <tbody>
              {DATA.map((r) => (
                <tr key={r.name} className="border-t border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all">
                  <TD>{r.name}</TD><TD>{r.position}</TD><TD>{r.age}</TD><TD>{r.country}</TD>
                  <td className="px-4 py-2"><RowDropdown /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableCard>

        {/* Pagination */}
        <TableCard title="Pagination">
          <table className="border-collapse w-full text-nowrap text-left text-sm">
            <thead className="bg-gray-50 dark:bg-black text-gray-400 border-t border-gray-200 dark:border-gray-800">
              <tr><TH>Name</TH><TH>Position</TH><TH>Age</TH><TH>Country</TH><TH></TH></tr>
            </thead>
            <tbody>
              {DATA.map((r) => (
                <tr key={r.name} className="border-t border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all">
                  <TD>{r.name}</TD><TD>{r.position}</TD><TD>{r.age}</TD><TD>{r.country}</TD>
                  <td className="px-4 py-2"><RowDropdown /></td>
                </tr>
              ))}
            </tbody>
          </table>
          <nav className="flex items-center justify-end px-4 py-3 gap-1 border-t border-gray-200 dark:border-gray-800">
            <button disabled className="w-9 h-9 flex items-center justify-center rounded-md bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:pointer-events-none transition-all">
              <span className="icon-[tabler--chevrons-left] text-sm" />
            </button>
            {[1, 2, 3].map((n) => (
              <button key={n} className={`w-9 h-9 flex items-center justify-center rounded-md text-sm font-medium transition-all ${n === 1 ? "bg-primary-500 text-white pointer-events-none" : "bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700"}`}>{n}</button>
            ))}
            <button className="w-9 h-9 flex items-center justify-center rounded-md bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all">
              <span className="icon-[tabler--chevrons-right] text-sm" />
            </button>
          </nav>
        </TableCard>

        {/* Sorting Arrows */}
        <TableCard title="Sorting Arrows">
          <table className="border-collapse w-full text-nowrap text-left text-sm">
            <thead className="bg-gray-50 dark:bg-black text-gray-400 border-t border-gray-200 dark:border-gray-800">
              <tr>
                {["Name", "Position", "Age", "Country"].map((h, i) => (
                  <th key={h} className="px-4 py-3 font-medium">
                    <div className="flex justify-between items-center gap-2">
                      <span>{h}</span>
                      {(i === 0 || i === 2) && (
                        <button type="button" className="flex flex-col leading-none gap-0.5 text-gray-300 dark:text-gray-600 hover:text-primary-500 transition-all">
                          <span className="icon-[tabler--arrow-up] text-xs" />
                          <span className="icon-[tabler--arrow-down] text-xs" />
                        </button>
                      )}
                    </div>
                  </th>
                ))}
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {DATA.map((r) => (
                <tr key={r.name} className="border-t border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all">
                  <TD>{r.name}</TD><TD>{r.position}</TD><TD>{r.age}</TD><TD>{r.country}</TD>
                  <td className="px-4 py-2"><RowDropdown /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableCard>

      </div>
    </div>
  );
}
