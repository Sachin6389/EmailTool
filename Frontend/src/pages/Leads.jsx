
import React, { useEffect, useState } from "react";
import {
  getLeads,
  addLead,
  updateLead,
  deleteLead,
} from "../services/leadApi";
import { generateLeads } from "../services/aiApi";

const emptyForm = {
  name: "",
  email: "",
  position: "",
  company: "",
};

function Leads() {
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  // AI states
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiUserId, setAiUserId] = useState("");
  const [aiSessionId, setAiSessionId] = useState(
    () => crypto.randomUUID()
  );
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState("");

  const [error, setError] = useState("");

  // Fetch leads
  const fetchLeads = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getLeads();
      setLeads(Array.isArray(data) ? data : []);
    } catch (err) {
      if (err.response?.status === 404) {
        setLeads([]);
      } else {
        setError(
          err.response?.data?.message ||
          "Unable to fetch leads"
        );
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  // Form input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Add / Update
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      if (editingId) {
        await updateLead(editingId, form);
      } else {
        await addLead(form);
      }

      setForm(emptyForm);
      setEditingId(null);
      setShowForm(false);

      await fetchLeads();
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Something went wrong"
      );
    } finally {
      setSaving(false);
    }
  };

  // Edit lead
  const handleEdit = (lead) => {
    setForm({
      name: lead.name,
      email: lead.email,
      position: lead.position,
      company: lead.company,
    });

    setEditingId(lead._id);
    setShowForm(true);
  };

  // Delete lead
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this lead?")) {
      return;
    }

    try {
      await deleteLead(id);
      await fetchLeads();
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Unable to delete lead"
      );
    }
  };

  // AI lead research
  const handleAI = async (e) => {
    e.preventDefault();

    if (!aiUserId.trim() || !aiPrompt.trim()) {
      alert("User ID and AI prompt are required");
      return;
    }

    try {
      setAiLoading(true);
      setAiResult("");

      const result = await generateLeads(
        aiUserId,
        aiSessionId,
        aiPrompt
      );

      setAiResult(
        result.answer ||
        JSON.stringify(result, null, 2) ||
        "No response received"
      );
    } catch (err) {
      setAiResult(
        err.response?.data?.detail ||
        "AI lead generation failed. Check your FastAPI server."
      );
    } finally {
      setAiLoading(false);
    }
  };

  const filteredLeads = leads.filter((lead) =>
    [
      lead.name,
      lead.email,
      lead.position,
      lead.company,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const stats = [
    {
      title: "Total Leads",
      value: leads.length,
      color: "text-blue-600",
    },
    {
      title: "Companies",
      value: new Set(leads.map((l) => l.company.toLowerCase())).size,
      color: "text-purple-600",
    },
    {
      title: "Contacts",
      value: leads.length,
      color: "text-green-600",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Lead Management
            </h1>
            <p className="text-gray-500 mt-2">
              Manage your contacts and discover potential customers.
            </p>
          </div>

          <button
            onClick={() => {
              setForm(emptyForm);
              setEditingId(null);
              setShowForm(true);
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
          >
            + Add New Lead
          </button>
        </div>

        {/* Statistics */}
        <div className="grid sm:grid-cols-3 gap-5 mb-8">
          {stats.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-xl shadow-sm p-6"
            >
              <p className="text-gray-500">{item.title}</p>
              <h2 className={`text-3xl font-bold mt-2 ${item.color}`}>
                {item.value}
              </h2>
            </div>
          ))}
        </div>

        {/* AI Lead Generator */}
        <div className="bg-gradient-to-r from-indigo-700 to-blue-600 rounded-2xl p-6 md:p-8 text-white mb-8">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">🤖</span>
            <div>
              <h2 className="text-2xl font-bold">
                AI Lead Research Agent
              </h2>
              <p className="text-blue-100 text-sm">
                Powered by FastAPI + LangGraph
              </p>
            </div>
          </div>

          <form onSubmit={handleAI} className="space-y-4 mt-6">
            <input
              value={aiUserId}
              onChange={(e) => setAiUserId(e.target.value)}
              placeholder="Authenticated User ID"
              className="w-full p-3 rounded-lg text-gray-800 outline-none"
            />

            <textarea
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              rows="3"
              placeholder="Example: Research 10 software companies in Bangalore and identify potential decision-makers, their positions, and publicly available business contact emails."
              className="w-full p-4 rounded-lg text-gray-800 outline-none resize-none"
            />

            <button
              disabled={aiLoading}
              className="bg-white text-blue-700 font-bold px-6 py-3 rounded-lg hover:bg-blue-50 disabled:opacity-60"
            >
              {aiLoading
                ? "Researching..."
                : "✨ Generate Leads with AI"}
            </button>
          </form>

          {aiResult && (
            <div className="mt-6 bg-white text-gray-800 p-5 rounded-xl">
              <h3 className="font-bold text-lg mb-3">
                AI Research Results
              </h3>
              <pre className="whitespace-pre-wrap text-sm font-sans leading-7">
                {aiResult}
              </pre>
              <p className="text-xs text-gray-500 mt-4">
                Review AI research results and verify contact details
                before manually adding leads.
              </p>
            </div>
          )}
        </div>

        {/* Lead Table */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="p-6 flex flex-col md:flex-row justify-between gap-4">
            <h2 className="text-xl font-bold text-gray-800">
              All Leads ({filteredLeads.length})
            </h2>

            <input
              type="text"
              placeholder="Search name, email, company..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border rounded-lg px-4 py-2 outline-blue-500 md:w-80"
            />
          </div>

          {error && (
            <p className="text-red-600 px-6 pb-4">{error}</p>
          )}

          {loading ? (
            <div className="p-12 text-center text-gray-500">
              Loading leads...
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-600 text-sm">
                  <tr>
                    <th className="p-4">Contact</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Position</th>
                    <th className="p-4">Company</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredLeads.map((lead) => (
                    <tr
                      key={lead._id}
                      className="border-t hover:bg-gray-50"
                    >
                      <td className="p-4 font-semibold text-gray-800">
                        {lead.name}
                      </td>
                      <td className="p-4 text-gray-600">
                        {lead.email}
                      </td>
                      <td className="p-4 text-gray-600">
                        {lead.position}
                      </td>
                      <td className="p-4 text-gray-600">
                        {lead.company}
                      </td>
                      <td className="p-4">
                        <div className="flex gap-3">
                          <button
                            onClick={() => handleEdit(lead)}
                            className="text-blue-600 hover:text-blue-800 font-medium"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => handleDelete(lead._id)}
                            className="text-red-600 hover:text-red-800 font-medium"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {filteredLeads.length === 0 && (
                    <tr>
                      <td
                        colSpan="5"
                        className="text-center p-12 text-gray-500"
                      >
                        No leads found. Add your first lead!
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Add / Edit Modal */}
        {showForm && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-lg rounded-2xl p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">
                  {editingId ? "Update Lead" : "Add New Lead"}
                </h2>

                <button
                  onClick={() => setShowForm(false)}
                  className="text-gray-500 text-2xl"
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {[
                  { name: "name", label: "Full Name", type: "text" },
                  { name: "email", label: "Email Address", type: "email" },
                  { name: "position", label: "Job Position", type: "text" },
                  { name: "company", label: "Company Name", type: "text" },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="block text-sm font-medium mb-2">
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      name={field.name}
                      value={form[field.name]}
                      onChange={handleChange}
                      required
                      className="w-full border rounded-lg p-3 outline-blue-500"
                    />
                  </div>
                ))}

                <button
                  disabled={saving}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 disabled:opacity-60"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Update Lead"
                    : "Save Lead"}
                </button>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default Leads;
