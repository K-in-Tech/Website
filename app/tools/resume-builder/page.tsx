"use client";

import { useState } from "react";

type ExperienceEntry = {
  id: string;
  title: string;
  company: string;
  duration: string;
  description: string;
};

type EducationEntry = {
  id: string;
  school: string;
  degree: string;
  duration: string;
  description: string;
};

type ProjectEntry = {
  id: string;
  name: string;
  techStack: string;
  description: string;
};

function makeId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function emptyExperience(id: string = makeId()): ExperienceEntry {
  return {
    id,
    title: "",
    company: "",
    duration: "",
    description: "",
  };
}

function emptyEducation(id: string = makeId()): EducationEntry {
  return {
    id,
    school: "",
    degree: "",
    duration: "",
    description: "",
  };
}

function emptyProject(id: string = makeId()): ProjectEntry {
  return {
    id,
    name: "",
    techStack: "",
    description: "",
  };
}

export default function ResumeBuilderPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");

  const [summary, setSummary] = useState("");

  const [skills, setSkills] = useState("");

  // Stable ids for the entries rendered on first mount, so the id/htmlFor
  // pairs generated during server rendering match the client's initial
  // render exactly (a random id here would cause a hydration mismatch).
  // User-added entries (see addExperience/addEducation/addProject below)
  // only ever run on the client, so those safely use random ids.
  const [education, setEducation] = useState<EducationEntry[]>([
    emptyEducation("education-initial"),
  ]);

  const [experience, setExperience] = useState<ExperienceEntry[]>([
    emptyExperience("experience-initial"),
  ]);

  const [projects, setProjects] = useState<ProjectEntry[]>([
    emptyProject("project-initial"),
  ]);

  // --- Experience helpers ---
  const addExperience = () =>
    setExperience((prev) => [...prev, emptyExperience()]);

  const removeExperience = (id: string) =>
    setExperience((prev) => prev.filter((item) => item.id !== id));

  const updateExperience = (
    id: string,
    field: keyof Omit<ExperienceEntry, "id">,
    value: string
  ) =>
    setExperience((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );

  // --- Education helpers ---
  const addEducation = () =>
    setEducation((prev) => [...prev, emptyEducation()]);

  const removeEducation = (id: string) =>
    setEducation((prev) => prev.filter((item) => item.id !== id));

  const updateEducation = (
    id: string,
    field: keyof Omit<EducationEntry, "id">,
    value: string
  ) =>
    setEducation((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );

  // --- Project helpers ---
  const addProject = () => setProjects((prev) => [...prev, emptyProject()]);

  const removeProject = (id: string) =>
    setProjects((prev) => prev.filter((item) => item.id !== id));

  const updateProject = (
    id: string,
    field: keyof Omit<ProjectEntry, "id">,
    value: string
  ) =>
    setProjects((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );

  const downloadResumeData = () => {
    const data = {
      name,
      email,
      phone,
      location,
      summary,
      skills,
      education,
      experience,
      projects,
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = "resume-data.json";
    a.click();

    URL.revokeObjectURL(url);
  };

  const printResume = () => {
    window.print();
  };

  const skillsList = skills
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);

  return (
    <main className="min-h-screen bg-black text-white px-6 py-12 print:bg-white print:p-0">
      {/* Print-only layout rules: hide the editor/chrome and let the
          preview card fill the printed page cleanly. */}
      <style>{`
        @media print {
          .no-print {
            display: none !important;
          }
          .print-preview {
            border: none !important;
            border-radius: 0 !important;
            box-shadow: none !important;
            padding: 0 !important;
            margin: 0 !important;
            max-width: none !important;
            width: 100% !important;
          }
        }
      `}</style>

      <div className="max-w-7xl mx-auto print:max-w-none">
        {/* Header */}
        <div className="text-center mb-10 no-print">
          <h1 className="text-5xl font-black bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Resume Builder
          </h1>

          <p className="mt-4 text-gray-400">
            Create an ATS-friendly resume directly inside K in Tech.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 print:block">
          {/* FORM */}
          <div className="no-print rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-2xl font-bold mb-6">Resume Information</h2>

            <div className="space-y-4">
              <Input label="Full Name" value={name} setValue={setName} />

              <Input label="Email" value={email} setValue={setEmail} />

              <Input label="Phone" value={phone} setValue={setPhone} />

              <Input
                label="Location"
                value={location}
                setValue={setLocation}
              />

              <TextArea
                label="Professional Summary"
                value={summary}
                setValue={setSummary}
              />

              <TextArea
                label="Skills (comma separated)"
                value={skills}
                setValue={setSkills}
              />

              {/* Experience */}
              <Section
                title="Experience"
                onAdd={addExperience}
                addLabel="Add Experience"
              >
                {experience.map((item, index) => (
                  <EntryCard
                    key={item.id}
                    index={index}
                    label="Experience"
                    onRemove={() => removeExperience(item.id)}
                    removable={experience.length > 1}
                  >
                    <Input
                      label="Job Title"
                      idSuffix={item.id}
                      value={item.title}
                      setValue={(v) =>
                        updateExperience(item.id, "title", v)
                      }
                    />
                    <Input
                      label="Company"
                      idSuffix={item.id}
                      value={item.company}
                      setValue={(v) =>
                        updateExperience(item.id, "company", v)
                      }
                    />
                    <Input
                      label="Duration"
                      idSuffix={item.id}
                      value={item.duration}
                      setValue={(v) =>
                        updateExperience(item.id, "duration", v)
                      }
                      placeholder="e.g. Jan 2023 - Present"
                    />
                    <TextArea
                      label="Description"
                      idSuffix={item.id}
                      value={item.description}
                      setValue={(v) =>
                        updateExperience(item.id, "description", v)
                      }
                    />
                  </EntryCard>
                ))}
              </Section>

              {/* Education */}
              <Section
                title="Education"
                onAdd={addEducation}
                addLabel="Add Education"
              >
                {education.map((item, index) => (
                  <EntryCard
                    key={item.id}
                    index={index}
                    label="Education"
                    onRemove={() => removeEducation(item.id)}
                    removable={education.length > 1}
                  >
                    <Input
                      label="School"
                      idSuffix={item.id}
                      value={item.school}
                      setValue={(v) =>
                        updateEducation(item.id, "school", v)
                      }
                    />
                    <Input
                      label="Degree"
                      idSuffix={item.id}
                      value={item.degree}
                      setValue={(v) =>
                        updateEducation(item.id, "degree", v)
                      }
                    />
                    <Input
                      label="Duration"
                      idSuffix={item.id}
                      value={item.duration}
                      setValue={(v) =>
                        updateEducation(item.id, "duration", v)
                      }
                      placeholder="e.g. 2019 - 2023"
                    />
                    <TextArea
                      label="Description"
                      idSuffix={item.id}
                      value={item.description}
                      setValue={(v) =>
                        updateEducation(item.id, "description", v)
                      }
                    />
                  </EntryCard>
                ))}
              </Section>

              {/* Projects */}
              <Section
                title="Projects"
                onAdd={addProject}
                addLabel="Add Project"
              >
                {projects.map((item, index) => (
                  <EntryCard
                    key={item.id}
                    index={index}
                    label="Project"
                    onRemove={() => removeProject(item.id)}
                    removable={projects.length > 1}
                  >
                    <Input
                      label="Project Name"
                      idSuffix={item.id}
                      value={item.name}
                      setValue={(v) => updateProject(item.id, "name", v)}
                    />
                    <Input
                      label="Tech Stack"
                      idSuffix={item.id}
                      value={item.techStack}
                      setValue={(v) =>
                        updateProject(item.id, "techStack", v)
                      }
                    />
                    <TextArea
                      label="Description"
                      idSuffix={item.id}
                      value={item.description}
                      setValue={(v) =>
                        updateProject(item.id, "description", v)
                      }
                    />
                  </EntryCard>
                ))}
              </Section>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={printResume}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 font-bold transition hover:opacity-90"
                >
                  Download PDF / Print
                </button>

                <button
                  onClick={downloadResumeData}
                  className="w-full py-4 rounded-2xl border border-white/10 bg-white/5 font-semibold transition hover:bg-white/10"
                >
                  Export Data (JSON)
                </button>
              </div>
            </div>
          </div>

          {/* PREVIEW */}
          <div className="print-preview rounded-3xl border border-white/10 bg-white text-black p-8">
            <h1 className="text-3xl font-bold">{name || "Your Name"}</h1>

            <p className="mt-2 text-gray-600">
              {[email, phone, location].filter(Boolean).join(" • ")}
            </p>

            {summary && (
              <>
                <h2 className="mt-8 text-xl font-bold border-b pb-2">
                  Summary
                </h2>

                <p className="mt-3 whitespace-pre-wrap">{summary}</p>
              </>
            )}

            {skillsList.length > 0 && (
              <>
                <h2 className="mt-8 text-xl font-bold border-b pb-2">
                  Skills
                </h2>

                <div className="flex flex-wrap gap-2 mt-3">
                  {skillsList.map((skill, index) => (
                    <span
                      key={`${skill}-${index}`}
                      className="px-3 py-1 rounded bg-gray-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </>
            )}

            {experience.some(
              (item) =>
                item.title ||
                item.company ||
                item.duration ||
                item.description
            ) && (
              <>
                <h2 className="mt-8 text-xl font-bold border-b pb-2">
                  Experience
                </h2>

                <div className="mt-3 space-y-4">
                  {experience
                    .filter(
                      (item) =>
                        item.title ||
                        item.company ||
                        item.duration ||
                        item.description
                    )
                    .map((item) => (
                      <div key={item.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                          <p className="font-semibold">
                            {item.title || "Role"}
                            {item.company ? ` — ${item.company}` : ""}
                          </p>

                          {item.duration && (
                            <p className="text-sm text-gray-500">
                              {item.duration}
                            </p>
                          )}
                        </div>

                        {item.description && (
                          <p className="mt-1 whitespace-pre-wrap text-sm">
                            {item.description}
                          </p>
                        )}
                      </div>
                    ))}
                </div>
              </>
            )}

            {education.some(
              (item) =>
                item.school ||
                item.degree ||
                item.duration ||
                item.description
            ) && (
              <>
                <h2 className="mt-8 text-xl font-bold border-b pb-2">
                  Education
                </h2>

                <div className="mt-3 space-y-4">
                  {education
                    .filter(
                      (item) =>
                        item.school ||
                        item.degree ||
                        item.duration ||
                        item.description
                    )
                    .map((item) => (
                      <div key={item.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                          <p className="font-semibold">
                            {item.degree || "Degree"}
                            {item.school ? ` — ${item.school}` : ""}
                          </p>

                          {item.duration && (
                            <p className="text-sm text-gray-500">
                              {item.duration}
                            </p>
                          )}
                        </div>

                        {item.description && (
                          <p className="mt-1 whitespace-pre-wrap text-sm">
                            {item.description}
                          </p>
                        )}
                      </div>
                    ))}
                </div>
              </>
            )}

            {projects.some(
              (item) => item.name || item.techStack || item.description
            ) && (
              <>
                <h2 className="mt-8 text-xl font-bold border-b pb-2">
                  Projects
                </h2>

                <div className="mt-3 space-y-4">
                  {projects
                    .filter(
                      (item) =>
                        item.name || item.techStack || item.description
                    )
                    .map((item) => (
                      <div key={item.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                          <p className="font-semibold">
                            {item.name || "Project"}
                          </p>

                          {item.techStack && (
                            <p className="text-sm text-gray-500">
                              {item.techStack}
                            </p>
                          )}
                        </div>

                        {item.description && (
                          <p className="mt-1 whitespace-pre-wrap text-sm">
                            {item.description}
                          </p>
                        )}
                      </div>
                    ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

function Section({
  title,
  onAdd,
  addLabel,
  children,
}: {
  title: string;
  onAdd: () => void;
  addLabel: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-lg font-semibold">{title}</h3>

        <button
          type="button"
          onClick={onAdd}
          className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm font-medium transition hover:bg-white/10"
        >
          + {addLabel}
        </button>
      </div>

      <div className="space-y-4">{children}</div>
    </div>
  );
}

function EntryCard({
  index,
  label,
  removable,
  onRemove,
  children,
}: {
  index: number;
  label: string;
  removable: boolean;
  onRemove: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-3 rounded-2xl border border-white/10 bg-black/40 p-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">
          {label} #{index + 1}
        </span>

        {removable && (
          <button
            type="button"
            onClick={onRemove}
            className="text-xs font-medium text-red-400 transition hover:text-red-300"
          >
            Remove
          </button>
        )}
      </div>

      {children}
    </div>
  );
}

function Input({
  label,
  value,
  setValue,
  placeholder,
  idSuffix,
}: {
  label: string;
  value: string;
  setValue: (value: string) => void;
  placeholder?: string;
  idSuffix?: string;
}) {
  const id = `field-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}${
    idSuffix ? `-${idSuffix}` : ""
  }`;

  return (
    <div>
      <label htmlFor={id} className="block mb-2 text-gray-400">
        {label}
      </label>

      <input
        id={id}
        value={value}
        placeholder={placeholder}
        onChange={(e) => setValue(e.target.value)}
        className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 outline-none transition focus:border-blue-500/40"
      />
    </div>
  );
}

function TextArea({
  label,
  value,
  setValue,
  idSuffix,
}: {
  label: string;
  value: string;
  setValue: (value: string) => void;
  idSuffix?: string;
}) {
  const id = `field-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}${
    idSuffix ? `-${idSuffix}` : ""
  }`;

  return (
    <div>
      <label htmlFor={id} className="block mb-2 text-gray-400">
        {label}
      </label>

      <textarea
        id={id}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        rows={4}
        className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 outline-none transition resize-none focus:border-blue-500/40"
      />
    </div>
  );
}
