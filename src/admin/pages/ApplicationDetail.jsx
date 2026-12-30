import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Loader2,
  Mail,
  Phone,
  MapPin,
  FileText,
  MessageSquare,
  Calendar,
  ExternalLink,
  Download,
  Video,
  Trash2,
  Plus,
  Edit,
  Send,
  CheckCircle,
} from "lucide-react";
import {
  getJobApplication,
  updateApplicationStatus,
  addApplicationNote,
  scheduleInterview,
  deleteApplication,
  sendInterviewEmail,
} from "../api";
import { ErrorAlert } from "../components/ui";

const BRAND = "#447bbb";
const BRAND_DARK = "#2d5a9e";

const panelCls =
  "bg-white dark:bg-[#111724] border border-slate-200/80 dark:border-white/8 rounded-2xl shadow-xs";

const fieldCls =
  "w-full bg-slate-50/90 dark:bg-[#0b101b] border border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-xl px-3.5 py-2.5 text-sm outline-none transition-all duration-150 focus:bg-white dark:focus:bg-[#101726] focus:border-[#447bbb] focus:ring-4 focus:ring-[#447bbb]/15";

const labelCls =
  "block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5";

const APPLICATION_STATUSES = [
  "pending",
  "reviewed",
  "shortlisted",
  "interviewed",
  "offered",
  "rejected",
  "hired",
];

const formatDate = (dateString) => {
  if (!dateString) return "-";
  return new Date(dateString).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const formatDateTime = (dateString) => {
  if (!dateString) return "-";
  return new Date(dateString).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getStatusBadge = (status) => {
  const styles = {
    pending: "bg-slate-50 dark:bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-500/20",
    reviewed: "bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-500/20",
    shortlisted: "bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-500/20",
    interviewed: "bg-cyan-50 dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-200 dark:border-cyan-500/20",
    offered: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20",
    rejected: "bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 border-red-200 dark:border-red-500/20",
    hired: "bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 border-green-200 dark:border-green-500/20",
  };

  const label = status ? status.charAt(0).toUpperCase() + status.slice(1) : "Pending";

  return (
    <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full border ${styles[status] || styles.pending}`}>
      {label}
    </span>
  );
};

const ApplicationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [application, setApplication] = useState(null);
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusLoading, setStatusLoading] = useState(false);
  const [noteLoading, setNoteLoading] = useState(false);
  const [interviewLoading, setInterviewLoading] = useState(false);
  const [sendingEmail, setSendingEmail] = useState(false);
  const [emailSuccess, setEmailSuccess] = useState(false);
  const [sendingInterviewerEmail, setSendingInterviewerEmail] = useState(false);
  const [interviewerEmailSuccess, setInterviewerEmailSuccess] = useState(false);
  const [newNote, setNewNote] = useState("");
  const [showInterviewForm, setShowInterviewForm] = useState(false);
  const [interviewForm, setInterviewForm] = useState({
    date: "",
    time: "",
    meetingLink: "",
    interviewer: "",
    interviewerEmail: "",
    notes: "",
  });

  const fetchApplication = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getJobApplication(id);
      const applicationData = data.jobApplication || data.application || data;
      setApplication(applicationData);

      // Job details are already populated in the response
      if (applicationData?.jobId) {
        setJob(applicationData.jobId);
      }
    } catch (err) {
      setError(err?.response?.data?.message || err.message || "Failed to load application");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplication();
  }, [id]);

  const handleStatusChange = async (newStatus) => {
    setStatusLoading(true);
    try {
      await updateApplicationStatus(id, newStatus);
      setApplication((prev) => ({ ...prev, status: newStatus }));
    } catch (err) {
      setError(err?.response?.data?.message || err.message || "Failed to update status");
    } finally {
      setStatusLoading(false);
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    setNoteLoading(true);
    try {
      await addApplicationNote(id, newNote);
      setApplication((prev) => ({
        ...prev,
        notes: [
          { text: newNote, createdAt: new Date().toISOString(), author: "You" },
          ...(prev.notes || []),
        ],
      }));
      setNewNote("");
    } catch (err) {
      setError(err?.response?.data?.message || err.message || "Failed to add note");
    } finally {
      setNoteLoading(false);
    }
  };

  const handleScheduleInterview = async (e) => {
    e.preventDefault();
    setError("");

    const interviewerEmail = interviewForm.interviewerEmail.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!interviewerEmail) {
      setError("Please enter the interviewer's email address.");
      return;
    }

    if (!emailPattern.test(interviewerEmail)) {
      setError("Please enter a valid interviewer email address.");
      return;
    }

    setInterviewLoading(true);

    try {
      // Keep interviewerEmail as an explicit API payload property.
      const interviewData = {
        date: interviewForm.date,
        time: interviewForm.time,
        dateTime: `${interviewForm.date}T${interviewForm.time}`,
        meetingLink: interviewForm.meetingLink.trim(),
        interviewer: interviewForm.interviewer.trim(),
        interviewerEmail,
        notes: interviewForm.notes.trim(),
      };

      await scheduleInterview(id, interviewData);

      setApplication((prev) => ({
        ...prev,
        interviewSchedule: {
          ...interviewData,
          createdAt: new Date().toISOString(),
        },
      }));

      setShowInterviewForm(false);
      setInterviewForm({
        date: "",
        time: "",
        meetingLink: "",
        interviewer: "",
        interviewerEmail: "",
        notes: "",
      });
    } catch (err) {
      setError(
        err?.response?.data?.message ||
        err.message ||
        "Failed to schedule interview"
      );
    } finally {
      setInterviewLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this application?")) return;
    try {
      await deleteApplication(id);
      navigate("/admin/jobs/applications");
    } catch (err) {
      setError(err?.response?.data?.message || err.message || "Failed to delete application");
    }
  };

  const handleSendInterviewEmail = async () => {
    setSendingEmail(true);
    setEmailSuccess(false);
    try {
      await sendInterviewEmail(id, {
        sendToInterviewer: false,
      });
      setEmailSuccess(true);
      setTimeout(() => setEmailSuccess(false), 3000);
    } catch (err) {
      setError(err?.response?.data?.message || err.message || "Failed to send interview email");
    } finally {
      setSendingEmail(false);
    }
  };

  const handleSendInterviewerEmail = async () => {
    setError("");
    setInterviewerEmailSuccess(false);

    const interviewerEmail =
      application?.interviewSchedule?.interviewerEmail?.trim();

    if (!interviewerEmail) {
      setError("Please add the interviewer's email before sending the email.");
      return;
    }

    setSendingInterviewerEmail(true);

    try {
      await sendInterviewEmail(id, {
        sendToInterviewer: true,
        interviewerEmail,
      });

      setInterviewerEmailSuccess(true);
      setTimeout(() => setInterviewerEmailSuccess(false), 3000);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
        err.message ||
        "Failed to send email to interviewer"
      );
    } finally {
      setSendingInterviewerEmail(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 text-slate-400 gap-2 text-sm">
        <Loader2 className="w-5 h-5 animate-spin text-[#447bbb]" />
        Loading application…
      </div>
    );
  }

  if (!application) {
    return (
      <div className="flex items-center justify-center py-24 text-slate-400 gap-2 text-sm">
        Application not found
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate("/admin/jobs/applications")}
            aria-label="Back to applications"
            className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111724] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/6 transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              {application.fullName}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              {job?.title || "Unknown Position"} · Applied {formatDate(application.createdAt)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <button
            type="button"
            onClick={handleDelete}
            className="h-10 px-4 rounded-xl border border-red-200 dark:border-red-500/20 bg-white dark:bg-[#111724] text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>

      <ErrorAlert>{error}</ErrorAlert>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        {/* Main Content Column */}
        <div className="space-y-5 lg:col-span-2">
          {/* Job Details */}
          {job && (
            <div className={`${panelCls} p-5 space-y-4`}>
              <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-white/6">
                <FileText className="w-4 h-4 text-[#447bbb] dark:text-[#7eb2f0]" />
                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Job Details
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Position</label>
                  <span className="text-sm text-slate-900 dark:text-white">{job.title}</span>
                </div>
                <div>
                  <label className={labelCls}>Location</label>
                  <span className="text-sm text-slate-900 dark:text-white">{job.location}</span>
                </div>
                <div>
                  <label className={labelCls}>Job Type</label>
                  <span className="text-sm text-slate-900 dark:text-white">{job.jobType}</span>
                </div>
                <div>
                  <label className={labelCls}>Experience Level</label>
                  <span className="text-sm text-slate-900 dark:text-white">{job.experienceLevel}</span>
                </div>
                {job.salaryRange && (
                  <div>
                    <label className={labelCls}>Salary Range</label>
                    <span className="text-sm text-slate-900 dark:text-white">{job.salaryRange}</span>
                  </div>
                )}
                {job.department && (
                  <div>
                    <label className={labelCls}>Department</label>
                    <span className="text-sm text-slate-900 dark:text-white">{job.department}</span>
                  </div>
                )}
              </div>

              {job.description && (
                <div>
                  <label className={labelCls}>Description</label>
                  <p className="text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
                    {job.description}
                  </p>
                </div>
              )}

              {job.skills && job.skills.length > 0 && (
                <div>
                  <label className={labelCls}>Required Skills</label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {job.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-600 dark:text-slate-400"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Applicant Info */}
          <div className={`${panelCls} p-5 space-y-4`}>
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-white/6">
              <FileText className="w-4 h-4 text-[#447bbb] dark:text-[#7eb2f0]" />
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                Applicant Information
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Email</label>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-slate-400" />
                  <span className="text-sm text-slate-900 dark:text-white">{application.email}</span>
                </div>
              </div>
              <div>
                <label className={labelCls}>Phone</label>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-slate-400" />
                  <span className="text-sm text-slate-900 dark:text-white">{application.phone}</span>
                </div>
              </div>
              {application.location && (
                <div>
                  <label className={labelCls}>Location</label>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    <span className="text-sm text-slate-900 dark:text-white">{application.location}</span>
                  </div>
                </div>
              )}
              {application.currentCompany && (
                <div>
                  <label className={labelCls}>Current Company</label>
                  <span className="text-sm text-slate-900 dark:text-white">{application.currentCompany}</span>
                </div>
              )}
              {application.currentRole && (
                <div>
                  <label className={labelCls}>Current Role</label>
                  <span className="text-sm text-slate-900 dark:text-white">{application.currentRole}</span>
                </div>
              )}
              {application.expectedSalary && (
                <div>
                  <label className={labelCls}>Expected Salary</label>
                  <span className="text-sm text-slate-900 dark:text-white">{application.expectedSalary}</span>
                </div>
              )}
              {application.noticePeriod && (
                <div>
                  <label className={labelCls}>Notice Period</label>
                  <span className="text-sm text-slate-900 dark:text-white">{application.noticePeriod}</span>
                </div>
              )}
            </div>

            {application.coverLetter && (
              <div>
                <label className={labelCls}>Cover Letter</label>
                <p className="text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
                  {application.coverLetter}
                </p>
              </div>
            )}

            {application.experience && (
              <div>
                <label className={labelCls}>Experience</label>
                <p className="text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
                  {application.experience}
                </p>
              </div>
            )}

            {/* Links */}
            <div className="flex flex-wrap gap-2">
              {application.portfolio && (
                <a
                  href={application.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#447bbb] hover:underline"
                >
                  <ExternalLink className="w-3 h-3" />
                  Portfolio
                </a>
              )}
              {application.linkedin && (
                <a
                  href={application.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#447bbb] hover:underline"
                >
                  <ExternalLink className="w-3 h-3" />
                  LinkedIn
                </a>
              )}
              {application.github && (
                <a
                  href={application.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#447bbb] hover:underline"
                >
                  <ExternalLink className="w-3 h-3" />
                  GitHub
                </a>
              )}
            </div>

            {/* Resume */}
            {application.resumeUrl && (
              <div>
                <label className={labelCls}>Resume</label>
                <a
                  href={application.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
              </div>
            )}
          </div>

          {/* Internal Notes */}
          <div className={`${panelCls} p-5 space-y-4`}>
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-white/6">
              <MessageSquare className="w-4 h-4 text-[#447bbb] dark:text-[#7eb2f0]" />
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                Internal Notes
              </h2>
            </div>

            {/* Add note form */}
            <form onSubmit={handleAddNote} className="space-y-3">
              <textarea
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Add an internal note about this candidate…"
                rows={3}
                className={`${fieldCls} resize-y`}
              />
              <button
                type="submit"
                disabled={noteLoading || !newNote.trim()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-semibold transition-all duration-150 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed hover:brightness-110 active:scale-[0.99]"
                style={{
                  background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
                }}
              >
                {noteLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Adding…
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    Add Note
                  </>
                )}
              </button>
            </form>

            {/* Notes list */}
            {application.notes && application.notes.length > 0 && (
              <div className="space-y-3 mt-4">
                {application.notes.map((note, index) => (
                  <div
                    key={index}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-slate-900 dark:text-white">
                        {note.author || "Unknown"}
                      </span>
                      <span className="text-[11px] text-slate-400 dark:text-slate-500">
                        {formatDateTime(note.createdAt)}
                      </span>
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
                      {note.text}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Interviews */}
          <div className={`${panelCls} p-5 space-y-4`}>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-white/6">
              <div className="flex items-center gap-2">
                <Video className="w-4 h-4 text-[#447bbb] dark:text-[#7eb2f0]" />
                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Interview Schedule
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowInterviewForm(!showInterviewForm);
                  if (application.interviewSchedule) {
                    setInterviewForm({
                      date: application.interviewSchedule.date ? application.interviewSchedule.date.split('T')[0] : '',
                      time: application.interviewSchedule.time || '',
                      meetingLink: application.interviewSchedule.meetingLink || '',
                      interviewer: application.interviewSchedule.interviewer || '',
                      interviewerEmail: application.interviewSchedule.interviewerEmail || '',
                      notes: application.interviewSchedule.notes || '',
                    });
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#447bbb] text-white hover:brightness-110 transition-colors cursor-pointer"
              >
                {application.interviewSchedule ? (
                  <>
                    <Edit className="w-3 h-3" />
                    Edit
                  </>
                ) : (
                  <>
                    <Plus className="w-3 h-3" />
                    Schedule
                  </>
                )}
              </button>
            </div>

            {/* Interview form */}
            {showInterviewForm && (
              <form onSubmit={handleScheduleInterview} className="space-y-3 p-4 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelCls}>Date</label>
                    <input
                      type="date"
                      value={interviewForm.date}
                      onChange={(e) => setInterviewForm({ ...interviewForm, date: e.target.value })}
                      required
                      className={fieldCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Time</label>
                    <input
                      type="time"
                      value={interviewForm.time}
                      onChange={(e) => setInterviewForm({ ...interviewForm, time: e.target.value })}
                      required
                      className={fieldCls}
                    />
                  </div>
                </div>
                <div>
                  <label className={labelCls}>Meeting Link</label>
                  <input
                    type="url"
                    value={interviewForm.meetingLink}
                    onChange={(e) => setInterviewForm({ ...interviewForm, meetingLink: e.target.value })}
                    placeholder="https://meet.google.com/..."
                    className={fieldCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Interviewer</label>
                  <input
                    type="text"
                    value={interviewForm.interviewer}
                    onChange={(e) => setInterviewForm({ ...interviewForm, interviewer: e.target.value })}
                    placeholder="Interviewer name"
                    className={fieldCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Interviewer Email</label>
                  <input
                    type="email"
                    value={interviewForm.interviewerEmail}
                    onChange={(e) => setInterviewForm({ ...interviewForm, interviewerEmail: e.target.value })}
                    placeholder="interviewer@company.com"
                    autoComplete="email"
                    required
                    className={fieldCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Notes</label>
                  <textarea
                    value={interviewForm.notes}
                    onChange={(e) => setInterviewForm({ ...interviewForm, notes: e.target.value })}
                    placeholder="Interview context and preparation notes…"
                    rows={2}
                    className={`${fieldCls} resize-y`}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="submit"
                    disabled={interviewLoading}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-semibold transition-all duration-150 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed hover:brightness-110 active:scale-[0.99]"
                    style={{
                      background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
                    }}
                  >
                    {interviewLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        {application.interviewSchedule ? 'Updating…' : 'Scheduling…'}
                      </>
                    ) : (
                      <>
                        <Calendar className="w-4 h-4" />
                        {application.interviewSchedule ? 'Update Interview' : 'Schedule Interview'}
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowInterviewForm(false)}
                    className="px-4 py-2 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111724] text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/6 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* Interview details */}
            {application.interviewSchedule ? (
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Date</label>
                    <span className="text-sm text-slate-900 dark:text-white">
                      {formatDate(application.interviewSchedule.date)}
                    </span>
                  </div>
                  <div>
                    <label className={labelCls}>Time</label>
                    <span className="text-sm text-slate-900 dark:text-white">
                      {application.interviewSchedule.time}
                    </span>
                  </div>
                  <div>
                    <label className={labelCls}>Interviewer</label>
                    <span className="text-sm text-slate-900 dark:text-white">
                      {application.interviewSchedule.interviewer || "—"}
                    </span>
                  </div>
                  <div>
                    <label className={labelCls}>Interviewer Email</label>
                    <span className="text-sm text-slate-900 dark:text-white">
                      {application.interviewSchedule.interviewerEmail || "—"}
                    </span>
                  </div>
                  {application.interviewSchedule.meetingLink && (
                    <div className="sm:col-span-2">
                      <label className={labelCls}>Meeting Link</label>
                      <a
                        href={application.interviewSchedule.meetingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#447bbb] hover:underline"
                      >
                        <Video className="w-3 h-3" />
                        Join Meeting
                      </a>
                    </div>
                  )}
                </div>
                {application.interviewSchedule.notes && (
                  <div className="mt-4">
                    <label className={labelCls}>Notes</label>
                    <p className="text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
                      {application.interviewSchedule.notes}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No interview scheduled yet.
              </p>
            )}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-5 lg:sticky lg:top-22">
          {/* Status Card */}
          <div className={`${panelCls} p-5 space-y-4`}>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-white/6">
              Application Status
            </h2>

            <div className="flex items-center gap-2 mb-3">
              {getStatusBadge(application.status)}
            </div>

            <div className="space-y-2">
              <label className={labelCls}>Update Status</label>
              <div className="grid grid-cols-2 gap-2">
                {APPLICATION_STATUSES.map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => handleStatusChange(status)}
                    disabled={statusLoading || application.status === status}
                    className={`px-3 py-2 text-xs font-semibold rounded-lg cursor-pointer transition-colors ${application.status === status
                      ? "bg-[#447bbb] text-white"
                      : "bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-white/10"
                      } disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className={`${panelCls} p-5 space-y-3`}>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-white/6">
              Quick Actions
            </h2>

            {application.interviewSchedule && (
              <div className="grid grid-cols-2 gap-2">
                {/* Send to Applicant */}
                <button
                  type="button"
                  onClick={handleSendInterviewEmail}
                  disabled={sendingEmail}
                  className={`w-full min-w-0 flex items-center justify-center gap-2 px-2.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer disabled:opacity-60 ${emailSuccess
                      ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20"
                      : sendingEmail
                        ? "bg-slate-100 dark:bg-white/5 text-slate-400 border border-slate-200 dark:border-white/10"
                        : "bg-[#447bbb] text-white hover:brightness-110"
                    }`}
                >
                  {sendingEmail ? (
                    <Loader2 className="w-4 h-4 shrink-0 animate-spin" />
                  ) : emailSuccess ? (
                    <CheckCircle className="w-4 h-4 shrink-0" />
                  ) : (
                    <Send className="w-4 h-4 shrink-0" />
                  )}
                  <span className="truncate">
                    {sendingEmail ? "Sending..." : emailSuccess ? "Sent!" : "Email Applicant"}
                  </span>
                </button>

                {/* Send to Interviewer */}
                {application.interviewSchedule.interviewerEmail && (
                  <button
                    type="button"
                    onClick={handleSendInterviewerEmail}
                    disabled={sendingInterviewerEmail}
                    className={`w-full min-w-0 flex items-center justify-center gap-2 px-2.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer disabled:opacity-60 ${interviewerEmailSuccess
                        ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20"
                        : sendingInterviewerEmail
                          ? "bg-slate-100 dark:bg-white/5 text-slate-400 border border-slate-200 dark:border-white/10"
                          : "bg-[#447bbb] text-white hover:brightness-110"
                      }`}
                  >
                    {sendingInterviewerEmail ? (
                      <Loader2 className="w-4 h-4 shrink-0 animate-spin" />
                    ) : interviewerEmailSuccess ? (
                      <CheckCircle className="w-4 h-4 shrink-0" />
                    ) : (
                      <Send className="w-4 h-4 shrink-0" />
                    )}
                    <span className="truncate">
                      {sendingInterviewerEmail
                        ? "Sending..."
                        : interviewerEmailSuccess
                          ? "Sent!"
                          : "Email Interviewer"}
                    </span>
                  </button>
                )}
              </div>
            )}

            {/* Edit Job */}
            <button
              type="button"
              onClick={() =>
                navigate(`/admin/jobs/${application.jobId?._id || application.jobId}/edit`)
              }
              className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
            >
              <Edit className="w-4 h-4" />
              Edit Job
            </button>

            {/* View All Applications */}
            <button
              type="button"
              onClick={() => navigate("/admin/jobs/applications")}
              className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              View All Applications
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicationDetail;
