import { Briefcase, MapPin, Search, UserPlus } from 'lucide-react';
import { useMemo, useState } from 'react';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import PageHeader from '../../components/employer/PageHeader.jsx';
import StatusBadge from '../../components/employer/StatusBadge.jsx';
import { useEmployerPortal } from '../../context/EmployerPortalContext.jsx';

export default function TalentSearch() {
  const { activeJobs, addApplicantToJob, applications, talent } = useEmployerPortal();
  const [search, setSearch] = useState('');
  const [selectedJobId, setSelectedJobId] = useState(activeJobs[0]?.id || '');
  const [availability, setAvailability] = useState('All');
  const [feedback, setFeedback] = useState('');

  const results = useMemo(
    () =>
      talent.filter((candidate) => {
        const matchesSearch = !search || `${candidate.name} ${candidate.summary} ${candidate.tags.join(' ')}`.toLowerCase().includes(search.toLowerCase());
        const matchesAvailability = availability === 'All' || candidate.availability === availability;
        return matchesSearch && matchesAvailability;
      }),
    [availability, search, talent],
  );

  function handleAdd(candidateId) {
    if (!selectedJobId) {
      setFeedback('Select a published or active job first.');
      return;
    }

    const application = addApplicantToJob(candidateId, selectedJobId);
    const selectedJob = activeJobs.find((job) => job.id === selectedJobId);
    setFeedback(`Candidate routed to Applicants for ${selectedJob?.title || application.jobId}.`);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Employer Portal"
        title="Talent Search"
        description="Search the shared candidate pool, align prospects to live jobs and push them directly into the applicant pipeline."
      />

      <Card className="rounded-[28px]">
        <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_260px_220px]">
          <label className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 text-sm text-muted">
            <Search size={18} />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search skills, universities, candidate names..." className="w-full border-0 bg-transparent outline-none" />
          </label>
          <select value={selectedJobId} onChange={(event) => setSelectedJobId(event.target.value)} className="focus-ring h-12 rounded-xl border border-slate-200 bg-white px-4 text-sm text-ink">
            {activeJobs.length ? activeJobs.map((job) => <option key={job.id} value={job.id}>{job.title}</option>) : <option value="">No published jobs available</option>}
          </select>
          <select value={availability} onChange={(event) => setAvailability(event.target.value)} className="focus-ring h-12 rounded-xl border border-slate-200 bg-white px-4 text-sm text-ink">
            {['All', 'Immediate', '2 weeks', '3 weeks', '1 month'].map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
        {feedback ? <div className="mt-4 rounded-xl bg-violetSoft px-4 py-3 text-sm font-medium text-primary">{feedback}</div> : null}
      </Card>

      <div className="grid gap-5 lg:grid-cols-2 2xl:grid-cols-3">
        {results.map((candidate) => {
          const existingApplication = applications.find((application) => application.candidate.id === candidate.id && application.jobId === selectedJobId);

          return (
            <Card key={candidate.id} className="rounded-[28px]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-xl font-black text-ink">{candidate.name}</div>
                  <div className="mt-1 text-sm text-muted">{candidate.headline}</div>
                </div>
                <Badge tone="green">{candidate.matchScore}% match</Badge>
              </div>
              <div className="mt-4 space-y-2 text-sm text-muted">
                <div>{candidate.university} • {candidate.year}</div>
                <div className="flex items-center gap-2"><MapPin size={14} />{candidate.location}</div>
                <div>Availability: {candidate.availability}</div>
              </div>
              <p className="mt-4 text-sm leading-6 text-muted">{candidate.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {candidate.tags.map((tag) => <Badge key={tag} tone="gray">{tag}</Badge>)}
              </div>
              <div className="mt-5 flex items-center justify-between gap-3">
                {existingApplication ? <StatusBadge status={existingApplication.stage} /> : <div className="text-xs font-bold uppercase tracking-wide text-muted">Not yet in pipeline</div>}
                <Button variant={existingApplication ? 'outline' : 'primary'} className="rounded-xl px-4 py-2.5" onClick={() => handleAdd(candidate.id)}>
                  <UserPlus size={16} />
                  {existingApplication ? 'Re-open in Applicants' : 'Add to Applicants'}
                </Button>
              </div>
              {selectedJobId ? (
                <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-muted">
                  Routed into <span className="font-bold text-ink">{activeJobs.find((job) => job.id === selectedJobId)?.title || 'selected role'}</span>.
                </div>
              ) : null}
            </Card>
          );
        })}
      </div>

      {!results.length ? (
        <Card className="rounded-[28px] text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-violetSoft text-primary"><Briefcase size={28} /></div>
          <div className="mt-4 text-xl font-black text-ink">No matching candidates</div>
          <p className="mt-2 text-sm text-muted">Adjust search or availability filters to broaden the talent pool.</p>
        </Card>
      ) : null}
    </div>
  );
}
