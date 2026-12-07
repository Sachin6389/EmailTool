
import React, { useEffect, useState } from "react";
import {
  getCampaigns,
  addCampaign,
  deleteCampaign,
} from "../services/compaignApi";

import { getLeads } from "../services/leadApi";

import {
  generateEmail,
  decideApproval,
} from "../services/aiApi";

const initialForm = {
  name: "",
  audience: [],
  subject: "",
  Status: "Draft",
};

function Campaigns() {
  const [campaigns, setCampaigns] = useState([]);
  const [leads, setLeads] = useState([]);

  const [form, setForm] = useState(initialForm);

  const [showForm, setShowForm] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState(null);

  // AI states
  const [userId, setUserId] = useState("");
  const [sessionId, setSessionId] = useState("");
  const [prompt, setPrompt] = useState("");

  const [aiResult, setAiResult] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [approvalLoading, setApprovalLoading] = useState(false);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Fetch campaigns and leads
  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const [campaignData, leadData] = await Promise.all([
        getCampaigns().catch((err) => {
          if (err.response?.status === 404) return [];
          throw err;
        }),
        getLeads().catch((err) => {
          if (err.response?.status === 404) return [];
          throw err;
        }),
      ]);

      setCampaigns(
        Array.isArray(campaignData) ? campaignData : []
      );

      setLeads(
        Array.isArray(leadData) ? leadData : []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load campaigns"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Form changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Audience selection
  const handleAudience = (leadId) => {
    setForm((prev) => ({
      ...prev,
      audience: prev.audience.includes(leadId)
        ? prev.audience.filter((id) => id !== leadId)
        : [...prev.audience, leadId],
    }));
  };

  // Create campaign
  const handleCreate = async (e) => {
    e.preventDefault();

    if (form.audience.length === 0) {
      alert("Please select at least one lead.");
      return;
    }

    try {
      setSaving(true);

      await addCampaign(form);

      setForm(initialForm);
      setShowForm(false);

      await fetchData();
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Campaign creation failed"
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete campaign
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this campaign?")) return;

    try {
      await deleteCampaign(id);

      if (selectedCampaign?._id === id) {
        setSelectedCampaign(null);
        setAiResult(null);
      }

      await fetchData();
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Unable to delete campaign"
      );
    }
  };

  // Start campaign
  const handleSelectCampaign = (campaign) => {
    setSelectedCampaign(campaign);
    setAiResult(null);
    setSessionId(crypto.randomUUID());

    const selectedLeads = leads.filter((lead) =>
      campaign.audience.some((item) =>
        String(item?._id || item) === String(lead._id)
      )
    );

    const recipients = selectedLeads.map((lead) => ({
      name: lead.name,
      email: lead.email,
      position: lead.position,
      company: lead.company,
    }));

    setPrompt(
      `Create a professional personalized cold email for this campaign.

Campaign: ${campaign.name}
Campaign subject: ${campaign.subject}

Target audience:
${JSON.stringify(recipients, null, 2)}

Create an appropriate email draft for the selected audience.
Include a compelling subject and personalized email body.
Do not send the email yet. Prepare it for human approval.`
    );
  };

  // Generate email
  const handleGenerate = async (e) => {
    e.preventDefault();

    if (!selectedCampaign) return;

    if (!userId.trim() || !prompt.trim()) {
      alert("User ID and prompt are required.");
      return;
    }

    try {
      setAiLoading(true);
      setAiResult(null);

      const result = await generateEmail({
        user_id: userId,
        session_id: sessionId,
        message: prompt,
      });

      setAiResult(result);
    } catch (err) {
      alert(
        err.response?.data?.detail ||
        "AI email generation failed"
      );
    } finally {
      setAiLoading(false);
    }
  };

  // Approve / reject
  const handleApproval = async (decision) => {
    if (!sessionId || !aiResult?.approval_required) {
      alert("No approval request is available.");
      return;
    }

    try {
      setApprovalLoading(true);

      const result = await decideApproval({
        session_id: sessionId,
        decision,
      });

      setAiResult((prev) => ({
        ...prev,
        approval_required: false,
        approval: result.approval || prev.approval,
        status: result.status,
        answer: [
          prev?.answer,
          result.message,
        ].filter(Boolean).join("\n\n"),
      }));

      alert(result.message || "Approval processed successfully.");
    } catch (err) {
      alert(
        err.response?.data?.detail ||
        "Approval action failed"
      );
    } finally {
      setApprovalLoading(false);
    }
  };

  const totalLeads = campaigns.reduce(
    (total, campaign) =>
      total + (campaign.audience?.length || 0),
    0
  );

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Campaign Management
            </h1>
            <p className="text-gray-500 mt-2">
              Create campaigns and generate personalized cold emails.
            </p>
          </div>

          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
          >
            + Create Campaign
          </button>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-3 gap-5 mb-8">
          {[
            {
              label: "Total Campaigns",
              value: campaigns.length,
              color: "text-blue-600",
            },
            {
              label: "Audience Entries",
              value: totalLeads,
              color: "text-purple-600",
            },
            {
              label: "Total Leads",
              value: leads.length,
              color: "text-green-600",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-white p-6 rounded-xl shadow-sm"
            >
              <p className="text-gray-500">{item.label}</p>
              <h2 className={`text-3xl font-bold mt-2 ${item.color}`}>
                {item.value}
              </h2>
            </div>
          ))}
        </div>

        {error && (
          <p className="text-red-600 mb-5">{error}</p>
        )}

        <div className="grid lg:grid-cols-5 gap-6">

          {/* Campaign List */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-5">
            <h2 className="text-xl font-bold mb-5">
              Your Campaigns
            </h2>

            {loading ? (
              <p className="text-gray-500">Loading campaigns...</p>
            ) : campaigns.length === 0 ? (
              <p className="text-gray-500">
                No campaigns created yet.
              </p>
            ) : (
              <div className="space-y-4">
                {campaigns.map((campaign) => (
                  <div
                    key={campaign._id}
                    className={`border rounded-xl p-4 ${
                      selectedCampaign?._id === campaign._id
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200"
                    }`}
                  >
                    <div className="flex justify-between gap-2">
                      <div>
                        <h3 className="font-bold text-gray-800">
                          {campaign.name}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">
                          {campaign.subject}
                        </p>
                      </div>

                      <span className="text-xs h-fit bg-gray-100 px-2 py-1 rounded">
                        {campaign.Status}
                      </span>
                    </div>

                    <div className="flex justify-between items-center mt-4">
                      <span className="text-sm text-gray-500">
                        {campaign.audience?.length || 0} recipients
                      </span>

                      <div className="flex gap-3">
                        <button
                          onClick={() => handleSelectCampaign(campaign)}
                          className="text-blue-600 font-semibold text-sm"
                        >
                          Open
                        </button>

                        <button
                          onClick={() => handleDelete(campaign._id)}
                          className="text-red-600 font-semibold text-sm"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* AI Email Generator */}
          <div className="lg:col-span-3 bg-white rounded-2xl shadow-sm p-6">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-800">
                AI Email Generator
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Generate email content using your LangGraph agent.
              </p>
            </div>

            {!selectedCampaign ? (
              <div className="bg-slate-50 rounded-xl p-10 text-center">
                <div className="text-4xl mb-3">🤖</div>
                <h3 className="font-bold text-gray-700">
                  Select a campaign first
                </h3>
                <p className="text-gray-500 text-sm mt-2">
                  Open an existing campaign to generate its email draft.
                </p>
              </div>
            ) : (
              <>
                <div className="bg-blue-50 rounded-xl p-4 mb-5">
                  <p className="text-sm text-blue-600 font-semibold">
                    Selected Campaign
                  </p>
                  <h3 className="font-bold text-gray-800 mt-1">
                    {selectedCampaign.name}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Subject: {selectedCampaign.subject}
                  </p>
                </div>

                <form onSubmit={handleGenerate} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Authenticated User ID
                    </label>
                    <input
                      value={userId}
                      onChange={(e) => setUserId(e.target.value)}
                      placeholder="Your user ID"
                      required
                      className="w-full border rounded-lg p-3 outline-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Email Generation Instructions
                    </label>
                    <textarea
                      rows={7}
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      required
                      className="w-full border rounded-lg p-3 outline-blue-500 resize-y"
                    />
                  </div>

                  <button
                    disabled={aiLoading}
                    className="w-full bg-indigo-600 text-white p-3 rounded-lg font-bold hover:bg-indigo-700 disabled:opacity-60"
                  >
                    {aiLoading
                      ? "Generating email..."
                      : "✨ Generate Email Draft"}
                  </button>
                </form>

                {/* AI Response */}
                {aiResult && (
                  <div className="mt-6 border rounded-xl p-5">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-bold text-lg">
                        AI Email Result
                      </h3>

                      <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                        {aiResult.status || "Generated"}
                      </span>
                    </div>

                    <p className="text-gray-700 whitespace-pre-wrap leading-7">
                      {aiResult.answer ||
                        "No email content returned."}
                    </p>

                    {aiResult.errors?.length > 0 && (
                      <div className="mt-4 text-red-600 text-sm">
                        {aiResult.errors.join("\n")}
                      </div>
                    )}

                    {aiResult.approval_required && (
                      <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-4">
                        <h4 className="font-bold text-amber-800">
                          Human Approval Required
                        </h4>

                        <p className="text-sm text-amber-700 mt-2">
                          Review the generated email before approving.
                          Approval will execute your backend email workflow.
                        </p>

                        <div className="flex flex-wrap gap-3 mt-5">
                          <button
                            type="button"
                            disabled={approvalLoading}
                            onClick={() => handleApproval("accept")}
                            className="bg-green-600 text-white px-5 py-2 rounded-lg font-semibold disabled:opacity-60"
                          >
                            {approvalLoading
                              ? "Processing..."
                              : "✓ Approve & Send"}
                          </button>

                          <button
                            type="button"
                            disabled={approvalLoading}
                            onClick={() => handleApproval("reject")}
                            className="bg-red-600 text-white px-5 py-2 rounded-lg font-semibold disabled:opacity-60"
                          >
                            Reject Email
                          </button>
                        </div>
                      </div>
                    )}

                    {aiResult.status === "email_sent" && (
                      <div className="mt-5 bg-green-50 text-green-700 p-4 rounded-lg">
                        Email workflow reports successful sending.
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Create Campaign Modal */}
        {showForm && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto p-6">
              <div className="flex justify-between mb-6">
                <h2 className="text-2xl font-bold">
                  Create Campaign
                </h2>

                <button
                  onClick={() => setShowForm(false)}
                  className="text-2xl text-gray-500"
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleCreate} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Campaign Name
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="e.g. SaaS Startup Outreach"
                    className="w-full border rounded-lg p-3"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Email Subject
                  </label>
                  <input
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Partnership Opportunity"
                    className="w-full border rounded-lg p-3"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Campaign Status
                  </label>

                  <select
                    name="Status"
                    value={form.Status}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3"
                  >
                    <option value="Draft">Draft</option>
                    <option value="Active">Active</option>
                    <option value="Paused">Paused</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-medium">
                      Select Audience
                    </label>
                    <span className="text-sm text-blue-600">
                      {form.audience.length} selected
                    </span>
                  </div>

                  <div className="border rounded-lg max-h-48 overflow-y-auto p-3 space-y-3">
                    {leads.length === 0 ? (
                      <p className="text-gray-500 text-sm">
                        No leads available. Add leads first.
                      </p>
                    ) : (
                      leads.map((lead) => (
                        <label
                          key={lead._id}
                          className="flex gap-3 items-center cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={form.audience.includes(lead._id)}
                            onChange={() => handleAudience(lead._id)}
                          />

                          <div>
                            <p className="font-medium text-sm">
                              {lead.name}
                            </p>
                            <p className="text-xs text-gray-500">
                              {lead.email} · {lead.company}
                            </p>
                          </div>
                        </label>
                      ))
                    )}
                  </div>
                </div>

                <button
                  disabled={saving || leads.length === 0}
                  className="w-full bg-blue-600 text-white p-3 rounded-lg font-bold hover:bg-blue-700 disabled:opacity-60"
                >
                  {saving ? "Creating..." : "Create Campaign"}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Campaigns;
