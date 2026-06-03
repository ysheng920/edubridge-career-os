import {
  ArrowRight,
  Briefcase,
  ChevronDown,
  CircleAlert,
  CircleCheckBig,
  Eye,
  Info,
  Link2,
  LoaderCircle,
  MapPin,
  PencilLine,
  Plus,
  Sparkles,
  WandSparkles,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import StatusBadge from '../../components/employer/StatusBadge.jsx';
import { useEmployerPortal } from '../../context/EmployerPortalContext.jsx';
import { aiActions, defaultForm, employmentTypes, jobLevels, jobSteps, previewBullets, yearsOptions } from '../../data/mockEmployerJobs.js';

const locationOptions = ['Kuala Lumpur, Malaysia', 'Selangor, Malaysia', 'Remote - APAC'];
const editorControls = ['Paragraph', 'B', 'I', 'U', 'Bullets', 'Numbered', 'Align', 'Justify', 'Link', 'Image'];
const workModes = ['Hybrid', 'Remote', 'On-site'];
const priorities = ['High', 'Medium', 'Low'];
const pageSize = 3;

function Field({ label, hint, required, children }) {
  return (
    <label className="block">
      <div className="mb-2 text-sm font-bold text-ink">
        {label}
        {required ? <span className="text-rose-500"> *</span> : null}
      </div>
      {hint ? <p className="mb-3 text-xs text-muted">{hint}</p> : null}
      {children}
    </label>
  );
}

function Input({ className = '', ...props }) {
  return <input className={`focus-ring h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-ink placeholder:text-slate-400 ${className}`} {...props} />;
}

function Select({ children, className = '', ...props }) {
  return (
    <div className={`relative ${className}`}>
      <select className="focus-ring h-12 w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 pr-10 text-sm text-ink" {...props}>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
    </div>
  );
}

function GhostIconButton({ active, children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-lg px-2.5 py-1.5 text-sm font-bold transition ${active ? 'bg-violetSoft text-primary' : 'text-ink/70 hover:bg-slate-50'}`}
    >
      {children}
    </button>
  );
}

function ListEditor({ label, hint, required, items, emptyLabel, addLabel, onAdd, onRemove }) {
  return (
    <div>
      <Field label={label} hint={hint} required={required}>
        <div className="space-y-3">
          {items.length ? (
            items.map((item) => (
              <div key={item} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-ink">
                <span>{item}</span>
                <button type="button" onClick={() => onRemove(item)} className="rounded-md p-1 text-slate-400 transition hover:bg-slate-50 hover:text-rose-500">
                  <X size={16} />
                </button>
              </div>
            ))
          ) : (
            <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-5 text-sm text-muted">{emptyLabel}</div>
          )}
          <button
            type="button"
            onClick={onAdd}
            className="flex h-14 w-full items-center justify-center gap-2 rounded-xl border border-dashed border-primary/20 bg-white text-sm font-bold text-primary transition hover:bg-violetSoft"
          >
            <Plus size={16} />
            {addLabel}
          </button>
        </div>
      </Field>
    </div>
  );
}

function ReviewRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-4 py-4">
      <div className="text-sm font-bold text-muted">{label}</div>
      <div className="max-w-[70%] text-right text-sm text-ink">{value}</div>
    </div>
  );
}

export default function JobsManagement() {
  const { setHeaderConfig, setHeaderMessage } = useOutletContext();
  const {
    jobs,
    activeDraftId,
    activateJob,
    archiveJob,
    closeJob,
    loadJobDraft,
    publishJob,
    reopenJob,
    saveDraftJob,
  } = useEmployerPortal();
  const [currentStep, setCurrentStep] = useState(0);
  const [form, setForm] = useState(defaultForm);
  const [activeFormats, setActiveFormats] = useState(['B']);
  const [locationDraft, setLocationDraft] = useState(locationOptions[1]);
  const [previewExpanded, setPreviewExpanded] = useState(false);
  const [aiState, setAiState] = useState({ loading: false, error: '', message: '', activeId: '' });
  const [pageState, setPageState] = useState({ saving: false, bannerTone: 'green', banner: '' });
  const [universityDraft, setUniversityDraft] = useState('Asia Pacific University');
  const [jobSearch, setJobSearch] = useState('');
  const [jobFilter, setJobFilter] = useState('All');
  const [jobPage, setJobPage] = useState(1);
  const aiTimerRef = useRef();
  const pageTimerRef = useRef();
  const hydratedRef = useRef(false);

  useEffect(() => {
    if (hydratedRef.current) {
      return;
    }

    if (activeDraftId) {
      const draft = loadJobDraft(activeDraftId);
      if (draft) {
        setForm(draft);
        setCurrentStep(Math.min(draft.workflowStep || 0, jobSteps.length - 1));
      }
    }

    hydratedRef.current = true;
  }, [activeDraftId, loadJobDraft]);

  useEffect(() => {
    return () => {
      clearTimeout(aiTimerRef.current);
      clearTimeout(pageTimerRef.current);
      setHeaderConfig(null);
    };
  }, [setHeaderConfig]);

  useEffect(() => {
    setHeaderConfig({
      onSaveDraft: () => handleSaveDraft(true),
      onPreview: () => {
        setCurrentStep(jobSteps.length - 1);
        showPageBanner('Preview refreshed with the latest job details.');
      },
      onPublish: handlePublish,
    });

    return () => setHeaderConfig(null);
  });

  const currentStatus = form.status || 'Draft';
  const visiblePreviewText = previewExpanded ? form.description : `${form.description.slice(0, 132)}${form.description.length > 132 ? '...' : ''}`;
  const extraSkillCount = Math.max(form.skills.length - 5, 0);
  const filteredJobs = useMemo(
    () =>
      jobs.filter((job) => {
        const matchesSearch = !jobSearch || `${job.title} ${job.department}`.toLowerCase().includes(jobSearch.toLowerCase());
        const matchesFilter = jobFilter === 'All' || job.status === jobFilter;
        return matchesSearch && matchesFilter;
      }),
    [jobFilter, jobSearch, jobs],
  );
  const pagedJobs = filteredJobs.slice((jobPage - 1) * pageSize, jobPage * pageSize);
  const maxJobPage = Math.max(1, Math.ceil(filteredJobs.length / pageSize));

  useEffect(() => {
    setJobPage(1);
  }, [jobFilter, jobSearch]);

  function patchForm(next) {
    setForm((current) => ({ ...current, ...next }));
  }

  function patchPreferences(next) {
    setForm((current) => ({
      ...current,
      preferences: {
        ...current.preferences,
        ...next,
      },
    }));
  }

  function toggleFormat(control) {
    if (['Paragraph', 'Bullets', 'Numbered', 'Align', 'Justify', 'Link', 'Image'].includes(control)) {
      return;
    }

    setActiveFormats((current) => (current.includes(control) ? current.filter((item) => item !== control) : [...current, control]));
  }

  function addListItem(key) {
    const templates = {
      responsibilities: [
        'Optimize applications for performance and scalability',
        'Work closely with product and design stakeholders on AI features',
        'Maintain secure and reliable deployment pipelines',
      ],
      skills: ['LLM Integration', 'MLOps', 'TensorFlow', 'Prompt Engineering'],
      qualifications: ['Experience shipping production-grade AI products', 'Strong communication and stakeholder management skills'],
    };

    setForm((current) => {
      const nextItem = templates[key].find((item) => !current[key].includes(item));
      return nextItem ? { ...current, [key]: [...current[key], nextItem] } : current;
    });
  }

  function removeListItem(key, item) {
    setForm((current) => ({ ...current, [key]: current[key].filter((entry) => entry !== item) }));
  }

  function addPreferenceUniversity() {
    patchPreferences({
      targetUniversities: form.preferences.targetUniversities.includes(universityDraft)
        ? form.preferences.targetUniversities
        : [...form.preferences.targetUniversities, universityDraft],
    });
  }

  function removePreferenceUniversity(university) {
    patchPreferences({
      targetUniversities: form.preferences.targetUniversities.filter((entry) => entry !== university),
    });
  }

  function runAiAction(actionId) {
    clearTimeout(aiTimerRef.current);
    setAiState({ loading: true, error: '', message: '', activeId: actionId });

    aiTimerRef.current = setTimeout(() => {
      if (!form.title.trim()) {
        setAiState({ loading: false, error: 'Add a job title first so AI suggestions have enough context.', message: '', activeId: actionId });
        return;
      }

      if (actionId === 'improve') {
        patchForm({
          description:
            'You will build intelligent, scalable AI-powered applications that solve real-world problems, improve customer workflows and deliver exceptional user experiences across the product suite.',
        });
        setAiState({ loading: false, error: '', message: 'JD improved with stronger outcome-focused language.', activeId: actionId });
        return;
      }

      if (actionId === 'autocomplete') {
        patchForm({
          responsibilities: [
            ...form.responsibilities,
            'Partner with data scientists to productionize machine learning models',
          ],
        });
        setAiState({ loading: false, error: '', message: 'Role details expanded with one suggested responsibility.', activeId: actionId });
        return;
      }

      patchForm({
        skills: [...new Set([...form.skills, 'APIs', 'Data Pipelines'])],
      });
      setAiState({ loading: false, error: '', message: 'Recommended skills added to strengthen talent matching.', activeId: actionId });
    }, 900);
  }

  function showPageBanner(message, bannerTone = 'green') {
    clearTimeout(pageTimerRef.current);
    setPageState((current) => ({ ...current, banner: message, bannerTone }));
    setHeaderMessage(message);
    pageTimerRef.current = setTimeout(() => {
      setPageState((current) => ({ ...current, banner: '', bannerTone: current.bannerTone }));
    }, 2200);
  }

  function validateStep(step) {
    if (step === 0) {
      return Boolean(form.title.trim() && form.description.trim() && form.location.length && form.employmentType && form.jobLevel);
    }

    if (step === 1) {
      return Boolean(form.responsibilities.length && form.skills.length);
    }

    if (step === 2) {
      return Boolean(form.preferences.applicationDeadline && form.preferences.workMode && form.preferences.priority);
    }

    return true;
  }

  function handleSaveDraft(fromHeader = false) {
    if (!validateStep(Math.min(currentStep, 2))) {
      showPageBanner('Please complete the current workflow step before saving this draft.', 'red');
      return null;
    }

    const savedJob = saveDraftJob(form, currentStep + 1);
    setForm((current) => ({ ...current, id: savedJob.id, status: savedJob.status, workflowStep: savedJob.workflowStep }));
    showPageBanner(fromHeader ? 'Draft saved from the header action.' : 'Draft saved successfully.');
    return savedJob;
  }

  function handlePublish() {
    if (!validateStep(0) || !validateStep(1) || !validateStep(2)) {
      showPageBanner('Complete Job Details, Requirements and Preferences before publishing.', 'red');
      setCurrentStep(0);
      return;
    }

    const published = publishJob(form);
    setForm((current) => ({ ...current, id: published.id, status: published.status, workflowStep: 4 }));
    setCurrentStep(jobSteps.length - 1);
    showPageBanner('Job published. Dashboard, applicants and analytics are now updated.');
  }

  function handleStatusChange(nextStatus) {
    const persisted = form.id ? form.id : handleSaveDraft();
    const jobId = typeof persisted === 'string' ? persisted : persisted?.id || form.id;
    if (!jobId) {
      return;
    }

    if (nextStatus === 'Published') {
      handlePublish();
      return;
    }

    if (nextStatus === 'Active') {
      activateJob(jobId);
    } else if (nextStatus === 'Closed') {
      closeJob(jobId);
    } else if (nextStatus === 'Archived') {
      archiveJob(jobId);
    } else if (nextStatus === 'Draft') {
      saveDraftJob({ ...form, id: jobId }, currentStep + 1);
    } else if (nextStatus === 'Reopen') {
      reopenJob(jobId);
    }

    setForm((current) => ({ ...current, id: jobId, status: nextStatus === 'Reopen' ? 'Active' : nextStatus }));
    showPageBanner(`Job moved to ${nextStatus === 'Reopen' ? 'Active' : nextStatus}.`);
  }

  function handleSaveAndContinue() {
    if (!validateStep(currentStep)) {
      showPageBanner('Please complete the required fields for this workflow step before continuing.', 'red');
      return;
    }

    setPageState((current) => ({ ...current, saving: true }));
    clearTimeout(pageTimerRef.current);
    pageTimerRef.current = setTimeout(() => {
      setPageState((current) => ({ ...current, saving: false }));
      if (currentStep === jobSteps.length - 1) {
        handlePublish();
        return;
      }

      handleSaveDraft();
      setCurrentStep((step) => Math.min(step + 1, jobSteps.length - 1));
    }, 700);
  }

  function handleSecondaryAction() {
    if (currentStep === 0) {
      setForm(defaultForm);
      setCurrentStep(0);
      setAiState({ loading: false, error: '', message: '', activeId: '' });
      showPageBanner('Form reset to the sample job draft.');
      return;
    }

    setCurrentStep((step) => Math.max(step - 1, 0));
  }

  function addLocation() {
    setForm((current) =>
      current.location.includes(locationDraft)
        ? current
        : { ...current, location: [...current.location, locationDraft] },
    );
  }

  function loadExistingJob(job) {
    const loaded = loadJobDraft(job.id);
    if (!loaded) {
      return;
    }

    setForm(loaded);
    setCurrentStep(Math.min(loaded.workflowStep || 0, jobSteps.length - 1));
    showPageBanner(`Loaded ${job.title} into the workflow editor.`);
  }

  function renderJobDetails() {
    return (
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-black tracking-[-0.02em] text-ink">Basic Information</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <Field label="Job Title" required>
              <Input value={form.title} onChange={(event) => patchForm({ title: event.target.value })} placeholder="e.g. AI Application Developer" />
            </Field>
            <Field label="Employment Type" required>
              <Select value={form.employmentType} onChange={(event) => patchForm({ employmentType: event.target.value })}>
                {employmentTypes.map((item) => <option key={item}>{item}</option>)}
              </Select>
            </Field>
            <Field label="Department / Team">
              <Input value={form.department} onChange={(event) => patchForm({ department: event.target.value })} placeholder="e.g. Engineering" />
            </Field>
            <Field label="Job Level" required>
              <Select value={form.jobLevel} onChange={(event) => patchForm({ jobLevel: event.target.value })}>
                {jobLevels.map((item) => <option key={item}>{item}</option>)}
              </Select>
            </Field>
            <div className="md:col-span-2">
              <Field label="Location" required>
                <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_150px_120px]">
                  <div className="flex min-h-12 flex-wrap items-center gap-2 rounded-xl border border-slate-200 px-3 py-2">
                    {form.location.length ? (
                      form.location.map((item) => (
                        <span key={item} className="inline-flex items-center gap-2 rounded-lg bg-violetSoft px-3 py-1.5 text-sm font-bold text-primary">
                          <MapPin size={14} />
                          {item}
                          <button type="button" onClick={() => patchForm({ location: form.location.filter((entry) => entry !== item) })}>
                            <X size={14} />
                          </button>
                        </span>
                      ))
                    ) : (
                      <span className="text-sm text-slate-400">Select one or more locations</span>
                    )}
                  </div>
                  <Select value={locationDraft} onChange={(event) => setLocationDraft(event.target.value)}>
                    {locationOptions.map((item) => <option key={item}>{item}</option>)}
                  </Select>
                  <Button variant="outline" className="justify-center rounded-xl px-4 py-3" onClick={addLocation}>Add Location</Button>
                </div>
                <label className="mt-4 inline-flex items-center gap-3 text-sm text-ink">
                  <input
                    type="checkbox"
                    checked={form.remote}
                    onChange={(event) => patchForm({ remote: event.target.checked })}
                    className="h-5 w-5 rounded border-slate-300 accent-primary"
                  />
                  <span className="font-medium">Remote</span>
                  <Info size={15} className="text-slate-400" />
                </label>
              </Field>
            </div>
          </div>
        </section>

        <section>
          <Field label="Job Description" required hint="Provide a clear overview of the role, key responsibilities and impact.">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 px-3 py-2">
                {editorControls.map((control) => (
                  <GhostIconButton key={control} active={activeFormats.includes(control)} onClick={() => toggleFormat(control)}>
                    {control}
                  </GhostIconButton>
                ))}
                <div className="ml-auto">
                  <Button variant="outline" className="rounded-lg px-3 py-2 text-xs" onClick={() => runAiAction('improve')}>
                    <Sparkles size={14} />
                    Generate with AI
                  </Button>
                </div>
              </div>
              <textarea
                value={form.description}
                onChange={(event) => patchForm({ description: event.target.value })}
                placeholder="Describe the role, the team, key responsibilities and the impact this role will make..."
                className="focus-ring min-h-[160px] w-full resize-none border-0 px-4 py-4 text-sm leading-7 text-ink placeholder:text-slate-400"
              />
              <div className="border-t border-slate-200 px-4 py-3 text-right text-xs font-bold text-slate-400">
                {form.description.length} / 5000
              </div>
            </div>
          </Field>
        </section>
      </div>
    );
  }

  function renderRequirements() {
    return (
      <div className="space-y-8">
        <div className="grid gap-5 md:grid-cols-2">
          <ListEditor
            label="Key Responsibilities"
            hint="Add the key tasks and responsibilities for this role."
            required
            items={form.responsibilities}
            emptyLabel="No responsibilities added yet."
            addLabel="Add Responsibility"
            onAdd={() => addListItem('responsibilities')}
            onRemove={(item) => removeListItem('responsibilities', item)}
          />
          <ListEditor
            label="Required Skills"
            hint="Add the must-have skills for this role."
            required
            items={form.skills}
            emptyLabel="No skills added yet."
            addLabel="Add Skill"
            onAdd={() => addListItem('skills')}
            onRemove={(item) => removeListItem('skills', item)}
          />
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <ListEditor
            label="Qualifications"
            hint="Add the required education and certifications."
            items={form.qualifications}
            emptyLabel="No qualifications added yet."
            addLabel="Add Qualification"
            onAdd={() => addListItem('qualifications')}
            onRemove={(item) => removeListItem('qualifications', item)}
          />
          <Field label="Years of Experience" hint="Select the ideal experience range for this role.">
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
              <Select value={form.yearsMin} onChange={(event) => patchForm({ yearsMin: event.target.value })}>
                {yearsOptions.map((item) => <option key={item} value={item}>{item === '0' ? 'Min. years' : item}</option>)}
              </Select>
              <span className="text-sm font-bold text-muted">to</span>
              <Select value={form.yearsMax} onChange={(event) => patchForm({ yearsMax: event.target.value })}>
                {yearsOptions.map((item) => <option key={item} value={item}>{item === '0' ? 'Max. years' : item}</option>)}
              </Select>
            </div>
          </Field>
        </div>
      </div>
    );
  }

  function renderPreferences() {
    return (
      <div className="space-y-8">
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Target Universities" hint="Optional target institutions to prioritize in sourcing.">
            <div className="space-y-3">
              <div className="flex min-h-12 flex-wrap items-center gap-2 rounded-xl border border-slate-200 px-3 py-2">
                {form.preferences.targetUniversities.map((item) => (
                  <span key={item} className="inline-flex items-center gap-2 rounded-lg bg-violetSoft px-3 py-1.5 text-sm font-bold text-primary">
                    {item}
                    <button type="button" onClick={() => removePreferenceUniversity(item)}>
                      <X size={14} />
                    </button>
                  </span>
                ))}
              </div>
              <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_120px]">
                <Input value={universityDraft} onChange={(event) => setUniversityDraft(event.target.value)} />
                <Button variant="outline" className="rounded-xl px-4 py-3" onClick={addPreferenceUniversity}>Add</Button>
              </div>
            </div>
          </Field>
          <Field label="Preferred Work Mode" required>
            <Select value={form.preferences.workMode} onChange={(event) => patchPreferences({ workMode: event.target.value })}>
              {workModes.map((item) => <option key={item}>{item}</option>)}
            </Select>
          </Field>
          <Field label="Hiring Priority" required>
            <Select value={form.preferences.priority} onChange={(event) => patchPreferences({ priority: event.target.value })}>
              {priorities.map((item) => <option key={item}>{item}</option>)}
            </Select>
          </Field>
          <Field label="Application Deadline" required>
            <Input type="date" value={form.preferences.applicationDeadline} onChange={(event) => patchPreferences({ applicationDeadline: event.target.value })} />
          </Field>
          <Field label="Candidate Communication Preference">
            <Input value={form.preferences.communication} onChange={(event) => patchPreferences({ communication: event.target.value })} />
          </Field>
          <Field label="Screening Notes">
            <textarea
              value={form.preferences.screeningNotes}
              onChange={(event) => patchPreferences({ screeningNotes: event.target.value })}
              className="focus-ring min-h-32 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-ink"
            />
          </Field>
        </div>
      </div>
    );
  }

  function renderReviewAndPublish() {
    return (
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-black tracking-[-0.02em] text-ink">Review &amp; Publish</h2>
          <p className="mt-2 text-sm text-muted">Validate the workflow details, update the job state and manage existing jobs from the same module.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <ReviewRow label="Current Status" value={<StatusBadge status={currentStatus} />} />
            <ReviewRow label="Workflow Progress" value={jobSteps[currentStep]} />
            <ReviewRow label="Role" value={`${form.title} • ${form.employmentType}`} />
            <ReviewRow label="Location" value={`${form.location.join(', ')}${form.remote ? ' • Remote' : ''}`} />
            <ReviewRow label="Required Skills" value={form.skills.join(', ')} />
            <ReviewRow label="Deadline" value={form.preferences.applicationDeadline} />
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button variant="outline" className="rounded-xl px-4 py-2.5" onClick={() => handleStatusChange('Draft')}>Move to Draft</Button>
            <Button variant="outline" className="rounded-xl px-4 py-2.5" onClick={() => handleStatusChange('Published')}>Publish</Button>
            <Button variant="outline" className="rounded-xl px-4 py-2.5" onClick={() => handleStatusChange('Active')}>Activate</Button>
            <Button variant="outline" className="rounded-xl px-4 py-2.5" onClick={() => handleStatusChange('Closed')}>Close</Button>
            <Button variant="ghost" className="rounded-xl px-4 py-2.5" onClick={() => handleStatusChange('Archived')}>Archive</Button>
            {currentStatus === 'Closed' || currentStatus === 'Archived' ? (
              <Button variant="ghost" className="rounded-xl px-4 py-2.5" onClick={() => handleStatusChange('Reopen')}>Reopen</Button>
            ) : null}
          </div>
        </section>

        <section>
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h3 className="text-xl font-black text-ink">All Jobs</h3>
              <p className="mt-1 text-sm text-muted">Search and filter every draft, live and archived role while staying inside the Jobs workflow.</p>
            </div>
            <div className="grid gap-3 md:grid-cols-[260px_180px]">
              <Input value={jobSearch} onChange={(event) => setJobSearch(event.target.value)} placeholder="Search job titles..." />
              <Select value={jobFilter} onChange={(event) => setJobFilter(event.target.value)}>
                {['All', 'Draft', 'Published', 'Active', 'Closed', 'Archived'].map((item) => <option key={item}>{item}</option>)}
              </Select>
            </div>
          </div>

          <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200">
            <table className="w-full border-collapse bg-white text-left">
              <thead className="bg-white text-xs font-black text-ink">
                <tr>
                  <th className="border-b border-slate-200 px-5 py-4">Role</th>
                  <th className="border-b border-slate-200 px-5 py-4">Status</th>
                  <th className="border-b border-slate-200 px-5 py-4">Applicants</th>
                  <th className="border-b border-slate-200 px-5 py-4">Updated</th>
                  <th className="border-b border-slate-200 px-5 py-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pagedJobs.map((job) => (
                  <tr key={job.id} className="border-b border-slate-100 text-sm last:border-b-0">
                    <td className="px-5 py-4">
                      <div className="font-bold text-ink">{job.title}</div>
                      <div className="mt-1 text-xs text-muted">{job.department} • {job.employmentType}</div>
                    </td>
                    <td className="px-5 py-4"><StatusBadge status={job.status} /></td>
                    <td className="px-5 py-4 text-ink">{job.applicantCount}</td>
                    <td className="px-5 py-4 text-muted">{job.updatedAt}</td>
                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        <Button variant="outline" className="rounded-lg px-3 py-2 text-xs" onClick={() => loadExistingJob(job)}>Open</Button>
                        {job.status === 'Draft' ? (
                          <Button className="rounded-lg px-3 py-2 text-xs" onClick={() => handleStatusChange('Published')}>Publish</Button>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 text-sm">
            <div className="text-muted">Showing {pagedJobs.length} of {filteredJobs.length} jobs</div>
            <div className="flex items-center gap-2">
              <Button variant="outline" className="rounded-lg px-3 py-2 text-xs" onClick={() => setJobPage((page) => Math.max(page - 1, 1))} disabled={jobPage === 1}>Previous</Button>
              <span className="text-muted">Page {jobPage} of {maxJobPage}</span>
              <Button variant="outline" className="rounded-lg px-3 py-2 text-xs" onClick={() => setJobPage((page) => Math.min(page + 1, maxJobPage))} disabled={jobPage === maxJobPage}>Next</Button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[2rem] font-black tracking-[-0.03em] text-ink">Create Job Role / JD</h1>
        <p className="mt-2 text-[15px] text-muted">Define the job details and requirements to find your ideal talent.</p>
      </div>

      {pageState.banner ? (
        <div className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-medium ${
          pageState.bannerTone === 'red' ? 'border-rose-200 bg-rose-50 text-rose-700' : 'border-emerald-200 bg-emerald-50 text-emerald-700'
        }`}>
          {pageState.bannerTone === 'red' ? <CircleAlert size={18} /> : <CircleCheckBig size={18} />}
          <span>{pageState.banner}</span>
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <Card className="overflow-hidden rounded-[28px] border-slate-200/90 p-0">
          <div className="border-b border-slate-200 px-5 py-4 sm:px-7">
            <div className="grid gap-4 md:grid-cols-4">
              {jobSteps.map((step, index) => (
                <button key={step} type="button" onClick={() => setCurrentStep(index)} className="flex items-center gap-3 rounded-xl px-2 py-2 text-left">
                  <span className={`grid h-7 w-7 place-items-center rounded-full text-xs font-black ${currentStep === index ? 'bg-primary text-white' : 'bg-slate-100 text-slate-500'}`}>
                    {index + 1}
                  </span>
                  <span className="flex-1">
                    <span className={`block text-sm font-bold ${currentStep === index ? 'text-primary' : 'text-ink/80'}`}>{step}</span>
                    <span className="mt-1 hidden h-px bg-slate-200 md:block" />
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="px-5 py-6 sm:px-7 sm:py-7">
            {currentStep === 0 ? renderJobDetails() : null}
            {currentStep === 1 ? renderRequirements() : null}
            {currentStep === 2 ? renderPreferences() : null}
            {currentStep === 3 ? renderReviewAndPublish() : null}
          </div>

          <div className="flex flex-col-reverse justify-between gap-4 border-t border-slate-200 px-5 py-5 sm:flex-row sm:px-7">
            <Button variant="outline" className="rounded-xl px-6 py-3" onClick={handleSecondaryAction}>
              {currentStep === 0 ? 'Cancel' : 'Back'}
            </Button>
            <Button className="rounded-xl px-6 py-3" onClick={handleSaveAndContinue} disabled={pageState.saving}>
              {pageState.saving ? <LoaderCircle size={16} className="animate-spin" /> : null}
              {currentStep === jobSteps.length - 1 ? 'Publish Job' : 'Save & Continue'}
              <ArrowRight size={16} />
            </Button>
          </div>
        </Card>

        <div className="space-y-5 xl:sticky xl:top-28 xl:self-start">
          <Card className="rounded-[28px]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-xl font-black text-ink">
                  <Sparkles className="text-primary" size={20} />
                  AI JD Assistant
                  <Badge className="ml-1" tone="purple">BETA</Badge>
                </div>
                <p className="mt-2 text-sm leading-6 text-muted">Get AI suggestions to create a more effective job description.</p>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {aiActions.map((action) => (
                <button
                  key={action.id}
                  type="button"
                  onClick={() => runAiAction(action.id)}
                  className={`flex w-full items-center gap-4 rounded-2xl border px-4 py-4 text-left transition ${
                    aiState.activeId === action.id ? 'border-primary/35 bg-violetSoft/50' : 'border-slate-200 hover:border-primary/20 hover:bg-slate-50'
                  }`}
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-violetSoft text-primary">
                    {action.id === 'skills' ? <Link2 size={18} /> : action.id === 'autocomplete' ? <WandSparkles size={18} /> : <PencilLine size={18} />}
                  </span>
                  <span className="flex-1">
                    <span className="block text-sm font-black text-ink">{action.title}</span>
                    <span className="mt-1 block text-xs text-muted">{action.description}</span>
                  </span>
                  <ArrowRight size={16} className="text-primary" />
                </button>
              ))}
            </div>

            <div className="mt-4 min-h-16 rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-4 py-3 text-sm">
              {aiState.loading ? (
                <div className="flex items-center gap-2 text-muted">
                  <LoaderCircle size={16} className="animate-spin text-primary" />
                  Generating AI suggestions...
                </div>
              ) : aiState.error ? (
                <div className="flex items-start gap-2 text-rose-600">
                  <CircleAlert size={16} className="mt-0.5" />
                  <span>{aiState.error}</span>
                </div>
              ) : aiState.message ? (
                <div className="flex items-start gap-2 text-emerald-700">
                  <CircleCheckBig size={16} className="mt-0.5" />
                  <span>{aiState.message}</span>
                </div>
              ) : (
                <div className="text-muted">Choose an AI action to populate this panel with suggestions.</div>
              )}
            </div>
          </Card>

          <Card className="rounded-[28px]">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-2xl font-black tracking-[-0.02em] text-ink">Job Preview</h2>
              <button type="button" className="inline-flex items-center gap-2 text-sm font-bold text-primary" onClick={() => setCurrentStep(jobSteps.length - 1)}>
                <Eye size={14} />
                Preview Full JD
              </button>
            </div>

            {form.title.trim() ? (
              <div className="mt-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex gap-4">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-violetSoft text-primary">
                      <Briefcase size={22} />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-ink">{form.title}</h3>
                      <p className="mt-1 text-sm text-muted">
                        {form.department || 'Department not set'} • {form.employmentType || 'Employment type'} • {form.location[0] || 'Location not set'}
                      </p>
                    </div>
                  </div>
                  <StatusBadge status={currentStatus} />
                </div>

                <div className="mt-6">
                  <h4 className="text-sm font-black text-ink">About the Role</h4>
                  <p className="mt-3 text-sm leading-7 text-muted">{visiblePreviewText}</p>
                  <button type="button" onClick={() => setPreviewExpanded((current) => !current)} className="mt-2 text-sm font-bold text-primary">
                    {previewExpanded ? 'Show less' : 'Show more'}
                  </button>
                </div>

                <div className="mt-6 border-t border-slate-200 pt-6">
                  <h4 className="text-sm font-black text-ink">Key Responsibilities</h4>
                  <ul className="mt-4 space-y-3">
                    {(form.responsibilities.length ? form.responsibilities : previewBullets).slice(0, 5).map((item) => (
                      <li key={item} className="flex gap-3 text-sm text-muted">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-slate-200 pt-6">
                  <h4 className="text-sm font-black text-ink">Required Skills</h4>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {form.skills.slice(0, 5).map((item) => <Badge key={item} tone="purple">{item}</Badge>)}
                    {extraSkillCount ? <Badge tone="gray">+{extraSkillCount}</Badge> : null}
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                  <div className="flex gap-3">
                    <CircleCheckBig size={18} className="mt-0.5" />
                    <div>
                      <div>This JD will help us match you with the right talent faster.</div>
                      <div className="mt-1 text-emerald-600">Publishing this role updates the employer dashboard, applicants and analytics views instantly.</div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-6 rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-5 py-8 text-sm text-muted">
                Start filling in the form to generate a live job preview.
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
