import type { Propsdetailes } from "../../../../type/job";

export const JobDetails = ({
  job,
  values,
  getCityName,
  getCountryName,
  getCategoryName,
  formatSalary,
}: Propsdetailes) => (
  <div className="space-y-6 text-sm text-gray-800">
    {/* Header */}
    <div className="flex flex-col gap-3 border-b pb-4 md:flex-row md:items-start md:justify-between">
      <div>
        <p className="text-xs font-medium text-gray-500 mb-1">
          Job ID: <span className="font-mono text-gray-700">{job.id}</span>
        </p>
        <h2 className="text-xl font-semibold text-gray-900">
          {values.title || "Untitled job"}
        </h2>
        <p className="mt-1 text-xs text-gray-500">
          Created at:{" "}
          <span className="font-medium text-gray-700">
            {job.created_at ? new Date(job.created_at).toLocaleString() : "-"}
          </span>
        </p>
      </div>
      <div className="flex flex-col items-start gap-2 md:items-end">
        <span
          className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${values.is_active
              ? "bg-emerald-100 text-emerald-800"
              : "bg-red-100 text-red-700"
            }`}
        >
          {values.is_active ? "Open" : "Closed"}
        </span>

     
        {values.deadline && (
          <span className="inline-flex items-center rounded-md bg-red-50 px-3 py-1 text-[11px] font-medium text-red-700">
            Deadline:{" "}
            <span className="ml-1 font-semibold text-red-900">
              {new Date(values.deadline).toLocaleDateString()}
            </span>
          </span>
        )}
      </div>
    </div>

    {/* Experience / Work / Compensation */}
    <div className="grid gap-5 md:grid-cols-3">
      <div className="rounded-xl bg-gray-50 p-4 shadow-sm ring-1 ring-gray-100/70">
        <p className="text-[11px] font-semibold uppercase text-gray-500">
          Experience
        </p>
        <p className="mt-1 text-sm">
          {values.experience 
            ? values.experience.toLowerCase().includes("year") 
              ? values.experience 
              : `${values.experience} years` 
            : "Not specified"}
        </p>
      </div>
      <div className="rounded-xl bg-gray-50 p-4 shadow-sm ring-1 ring-gray-100/70">
        <p className="text-[11px] font-semibold uppercase text-gray-500">
          Work setup
        </p>
        <div className="mt-1 flex flex-wrap gap-2">
          {values.work_type && (
            <span className="rounded-full bg-gray-900 px-3 py-1 text-[11px] font-semibold text-white capitalize">
              {values.work_type}
            </span>
          )}
          {values.work_place && (
            <span className="rounded-full bg-gray-200 px-3 py-1 text-[11px] font-semibold text-gray-800 capitalize">
              {values.work_place}
            </span>
          )}
        </div>
      </div>
      <div className="rounded-xl bg-red-50 p-4 shadow-sm ring-1 ring-red-100/80">
        <p className="text-[11px] font-semibold uppercase text-red-700">
          Compensation
        </p>
        <p className="mt-1 text-sm font-medium text-red-900">
          {formatSalary()}
        </p>
      </div>
         {job.skills && job.skills.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-xs font-semibold uppercase text-gray-500">
              Skills
            </h3>

            <div className="flex flex-wrap gap-2">
              {job.skills.map((skill) => (
                <span
                  key={skill.id}
                  className="rounded-full bg-blue-100 px-3 py-1 text-[11px] font-semibold text-blue-800"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        )}

    </div>

    {/* Location / Category / Status */}
    <div className="grid gap-5 md:grid-cols-2">
      <div className="space-y-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-gray-100/70">
        <p className="text-[11px] font-semibold uppercase text-gray-500">
          Location
        </p>
        <p className="text-sm">
          {values.city_id || values.country_id
            ? `${getCityName(values.city_id)}${values.city_id && values.country_id ? ", " : ""
            }${getCountryName(values.country_id)}`
            : "Not specified"}
        </p>
        <p className="mt-3 text-[11px] font-semibold uppercase text-gray-500">
          Address
        </p>
        <p className="text-sm">{values.address || "Not specified"}</p>
      </div>
      <div className="space-y-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-gray-100/70">
        <p className="text-[11px] font-semibold uppercase text-gray-500">
          Category
        </p>
        <p className="text-sm">
          {values.category_id
            ? getCategoryName(values.category_id)
            : "Not specified"}
        </p>
        <p className="mt-3 text-[11px] font-semibold uppercase text-gray-500">
          Active
        </p>
        <p className="text-sm">
          {values.is_active ? (
            <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-semibold text-emerald-800">
              Published
            </span>
          ) : (
            "Draft / Inactive"
          )}
        </p>
      </div>
    </div>

    {/* Text Sections */}
    <div className="space-y-4">
      {values.description && (
        <Section title="Description" text={values.description} />
      )}
      {values.responsibilities && (
        <Section title="Responsibilities" text={values.responsibilities} />
      )}
      {values.qualification && (
        <Section title="Qualifications" text={values.qualification} />
      )}
      {values.benefits && <Section title="Benefits" text={values.benefits} />}
    </div>
  </div>
);

/* Reusable Section */
const Section = ({ title, text }: { title: string; text: string }) => (
  <section>
    <h3 className="text-xs font-semibold uppercase text-gray-500 mb-1">
      {title}
    </h3>
    <p className="rounded-lg bg-gray-50 p-3 text-[13px] leading-relaxed whitespace-pre-line">
      {text}
    </p>
  </section>
);
