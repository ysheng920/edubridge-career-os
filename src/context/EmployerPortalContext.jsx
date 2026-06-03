import { createContext, useContext, useMemo, useState } from 'react';
import { defaultForm } from '../data/mockEmployerJobs.js';
import { initialApplications, initialJobs, smartMatchingSummary, talentPool, workflowDefaults } from '../data/mockEmployerPortal.js';

const EmployerPortalContext = createContext(null);

function today() {
  return '2026-06-04';
}

function normalizeJob(form, status, workflowStep, id) {
  return {
    id,
    title: form.title,
    department: form.department,
    employmentType: form.employmentType,
    jobLevel: form.jobLevel,
    location: form.location,
    remote: form.remote,
    description: form.description,
    responsibilities: form.responsibilities,
    skills: form.skills,
    qualifications: form.qualifications,
    yearsMin: form.yearsMin,
    yearsMax: form.yearsMax,
    preferences: form.preferences || workflowDefaults,
    status,
    workflowStep,
    updatedAt: today(),
  };
}

export function EmployerPortalProvider({ children }) {
  const [jobs, setJobs] = useState(initialJobs);
  const [applications, setApplications] = useState(initialApplications);
  const [talent] = useState(talentPool);
  const [activeDraftId, setActiveDraftId] = useState(initialJobs.find((job) => job.status === 'Draft')?.id || null);

  const talentById = useMemo(() => Object.fromEntries(talent.map((candidate) => [candidate.id, candidate])), [talent]);
  const jobsById = useMemo(() => Object.fromEntries(jobs.map((job) => [job.id, job])), [jobs]);

  const joinedApplications = useMemo(
    () =>
      applications
        .map((application) => ({
          ...application,
          candidate: talentById[application.candidateId],
          job: jobsById[application.jobId],
        }))
        .filter((application) => application.candidate && application.job),
    [applications, jobsById, talentById],
  );

  const jobRecords = useMemo(
    () =>
      jobs
        .map((job) => {
          const related = joinedApplications.filter((application) => application.jobId === job.id);
          const shortlistedCount = related.filter((application) => ['Shortlisted', 'Interview', 'Hired'].includes(application.stage)).length;
          const interviewCount = related.filter((application) => ['Interview', 'Hired'].includes(application.stage)).length;
          const hiredCount = related.filter((application) => application.stage === 'Hired').length;

          return {
            ...job,
            applicantCount: related.length,
            shortlistedCount,
            interviewCount,
            hiredCount,
            views: 120 + related.length * 14,
            conversionRate: related.length ? Math.round((hiredCount / related.length) * 100) : 0,
          };
        })
        .sort((first, second) => second.updatedAt.localeCompare(first.updatedAt)),
    [jobs, joinedApplications],
  );

  const activeJobs = useMemo(() => jobRecords.filter((job) => ['Published', 'Active'].includes(job.status)), [jobRecords]);
  const smartMatchingJob = useMemo(
    () => jobRecords.find((job) => job.id === smartMatchingSummary.jobId) || jobRecords[0] || null,
    [jobRecords],
  );
  const dashboardStats = useMemo(() => {
    const totalApplicants = joinedApplications.length;
    const hiredCount = joinedApplications.filter((application) => application.stage === 'Hired').length;
    const interviewCount = joinedApplications.filter((application) => application.stage === 'Interview').length;

    return {
      activeJobs: jobRecords.filter((job) => job.status === 'Active').length,
      publishedJobs: jobRecords.filter((job) => job.status === 'Published').length,
      draftJobs: jobRecords.filter((job) => job.status === 'Draft').length,
      closedJobs: jobRecords.filter((job) => job.status === 'Closed').length,
      totalApplicants,
      shortlisted: joinedApplications.filter((application) => application.stage === 'Shortlisted').length,
      interviews: interviewCount,
      hired: hiredCount,
      conversionRate: totalApplicants ? Math.round((hiredCount / totalApplicants) * 100) : 0,
    };
  }, [jobRecords, joinedApplications]);

  function persistJob(form, targetStatus, workflowStep = 0) {
    const nextId = form.id || activeDraftId || `job-${1000 + jobs.length + 1}`;
    const existing = jobs.find((job) => job.id === nextId);
    const normalized = normalizeJob(form, targetStatus, workflowStep, nextId);

    const nextJob = {
      ...existing,
      ...normalized,
      createdAt: existing?.createdAt || today(),
      publishedAt: targetStatus === 'Draft' ? existing?.publishedAt || '' : existing?.publishedAt || today(),
    };

    setJobs((current) => {
      const alreadyExists = current.some((job) => job.id === nextId);
      return alreadyExists ? current.map((job) => (job.id === nextId ? nextJob : job)) : [nextJob, ...current];
    });
    setActiveDraftId(nextJob.status === 'Draft' ? nextId : null);

    return nextJob;
  }

  function saveDraftJob(form, workflowStep = 0) {
    return persistJob(form, 'Draft', workflowStep);
  }

  function publishJob(form) {
    return persistJob(form, 'Published', 4);
  }

  function activateJob(jobId) {
    setJobs((current) => current.map((job) => (job.id === jobId ? { ...job, status: 'Active', updatedAt: today() } : job)));
  }

  function closeJob(jobId) {
    setJobs((current) => current.map((job) => (job.id === jobId ? { ...job, status: 'Closed', updatedAt: today() } : job)));
  }

  function archiveJob(jobId) {
    setJobs((current) => current.map((job) => (job.id === jobId ? { ...job, status: 'Archived', updatedAt: today() } : job)));
  }

  function reopenJob(jobId) {
    setJobs((current) => current.map((job) => (job.id === jobId ? { ...job, status: 'Active', updatedAt: today() } : job)));
  }

  function addApplicantToJob(candidateId, jobId, source = 'Talent Search', stage = 'Applied') {
    const existing = applications.find((application) => application.jobId === jobId && application.candidateId === candidateId);
    if (existing) {
      return {
        ...existing,
        job: jobsById[existing.jobId],
        candidate: talentById[existing.candidateId],
      };
    }

    const nextApplication = {
      id: `app-${200 + applications.length + 1}`,
      candidateId,
      jobId,
      stage,
      appliedOn: today(),
      source,
      matchScore: talentById[candidateId]?.matchScore || 70,
    };

    setApplications((current) => [nextApplication, ...current]);
    return {
      ...nextApplication,
      job: jobsById[jobId],
      candidate: talentById[candidateId],
    };
  }

  function moveApplicationToStage(applicationId, stage, details = {}) {
    setApplications((current) =>
      current.map((application) =>
        application.id === applicationId
          ? {
              ...application,
              stage,
              ...details,
            }
          : application,
      ),
    );
  }

  function shortlistApplicant(applicationId) {
    moveApplicationToStage(applicationId, 'Shortlisted', { shortlistedOn: today() });
  }

  function shortlistCandidateForJob(candidateId, jobId, source = 'Smart Matching') {
    const existing = applications.find((application) => application.jobId === jobId && application.candidateId === candidateId);
    if (existing) {
      shortlistApplicant(existing.id);
      return existing.id;
    }

    const created = addApplicantToJob(candidateId, jobId, source, 'Shortlisted');
    return created.id;
  }

  function inviteCandidateToApply(candidateId, jobId, source = 'Smart Matching') {
    const existing = applications.find((application) => application.jobId === jobId && application.candidateId === candidateId);
    if (existing) {
      moveApplicationToStage(existing.id, 'Invited', { invitedOn: today() });
      return existing.id;
    }

    const created = addApplicantToJob(candidateId, jobId, source, 'Invited');
    return created.id;
  }

  function scheduleInterview(applicationId, interviewDate = '2026-06-10 11:00') {
    moveApplicationToStage(applicationId, 'Interview', { interviewDate });
  }

  function hireApplicant(applicationId) {
    moveApplicationToStage(applicationId, 'Hired', { hiredOn: today() });
  }

  function returnToApplicants(applicationId) {
    moveApplicationToStage(applicationId, 'Applied');
  }

  function loadJobDraft(jobId) {
    const job = jobs.find((entry) => entry.id === jobId);
    if (!job) {
      return null;
    }

    setActiveDraftId(job.status === 'Draft' ? job.id : null);

    return {
      ...defaultForm,
      id: job.id,
      title: job.title,
      department: job.department,
      employmentType: job.employmentType,
      jobLevel: job.jobLevel,
      location: job.location,
      remote: job.remote,
      description: job.description,
      responsibilities: job.responsibilities,
      skills: job.skills,
      qualifications: job.qualifications,
      yearsMin: job.yearsMin,
      yearsMax: job.yearsMax,
      preferences: job.preferences || workflowDefaults,
      status: job.status,
      workflowStep: job.workflowStep,
    };
  }

  const value = useMemo(
    () => ({
      jobs: jobRecords,
      activeJobs,
      smartMatchingJob,
      smartMatchingSummary,
      applications: joinedApplications,
      talent,
      dashboardStats,
      activeDraftId,
      saveDraftJob,
      publishJob,
      activateJob,
      closeJob,
      archiveJob,
      reopenJob,
      addApplicantToJob,
      shortlistCandidateForJob,
      inviteCandidateToApply,
      shortlistApplicant,
      scheduleInterview,
      hireApplicant,
      returnToApplicants,
      loadJobDraft,
    }),
    [jobRecords, activeJobs, smartMatchingJob, joinedApplications, talent, dashboardStats, activeDraftId],
  );

  return <EmployerPortalContext.Provider value={value}>{children}</EmployerPortalContext.Provider>;
}

export function useEmployerPortal() {
  const value = useContext(EmployerPortalContext);

  if (!value) {
    throw new Error('useEmployerPortal must be used within EmployerPortalProvider');
  }

  return value;
}
