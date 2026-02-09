"use client";

import { useEffect, useState } from "react";

export default function ExamsPage() {
  const [exams, setExams] = useState([]);
  const [categories, setCategories] = useState([]);
  const [open, setOpen] = useState(false);

  const [form, setForm] = useState({
    title: "",
    categoryId: "",
    duration: 60,
    launchAt: ""
  });

  /* ================= TOKEN ================= */
  const getToken = () => localStorage.getItem("token");

  /* ================= LOAD ================= */
  const loadExams = async () => {
    const res = await fetch("/api/admin/exams", {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    const data = await res.json();
    setExams(data);
  };

  const loadCategories = async () => {
    const res = await fetch("/api/admin/categories", {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    });
    const data = await res.json();
    setCategories(data);
  };

  useEffect(() => {
    loadExams();
    loadCategories();
  }, []);

  /* ================= INPUT ================= */
  const handleChange = e => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  /* ================= SUBMIT ================= */
  const submit = async e => {
    e.preventDefault();

    if (!form.launchAt) {
      alert("Launch time required");
      return;
    }

    if (new Date(form.launchAt).getTime() <= Date.now()) {
      alert("Launch time must be in future");
      return;
    }

    const res = await fetch("/api/admin/exams", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(form) // ✅ SEND RAW datetime-local
    });

    const data = await res.json();
    alert(data.message);

    if (data.success) {
      setOpen(false);
      setForm({
        title: "",
        categoryId: "",
        duration: 60,
        launchAt: ""
      });
      loadExams();
    }
  };

  /* ================= DELETE ================= */
  const remove = async id => {
    if (!confirm("Delete this exam?")) return;

    await fetch("/api/admin/exams", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify({ id })
    });

    loadExams();
  };

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-8 bg-white p-4 rounded-xl shadow">
        <div className="flex items-center gap-3">
          <img src="/ERW.png" className="h-9" />
          <h1 className="text-2xl font-bold">Exams Manager</h1>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="px-5 py-2 text-white rounded-lg font-semibold"
          style={{
            background:
              "linear-gradient(135deg,rgb(101,73,133),rgb(150,120,190))"
          }}
        >
          + Create Exam
        </button>
      </div>

      {/* EMPTY */}
      {exams.length === 0 && !open && (
        <div className="bg-white p-10 rounded-xl shadow text-center">
          <img src="/ERW.png" className="h-16 mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">No Exams Created</h2>
          <p className="text-gray-500 mb-5">Create your first exam</p>
        </div>
      )}

      {/* LIST */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {exams.map(exam => (
          <div key={exam._id} className="bg-white p-5 rounded-xl shadow">
            <h3 className="font-semibold text-lg mb-2">{exam.title}</h3>

            <p className="text-sm text-gray-600">
              Category: {exam.categoryId?.name}
            </p>

            <p className="text-sm text-gray-600">
              Questions: {exam.totalQuestions}
            </p>

            <p className="text-sm text-gray-600">
              Duration: {exam.duration} min
            </p>

            <p className="text-sm text-gray-600 mb-3">
              Launch: {new Date(exam.launchAt).toLocaleString()}
            </p>

            <button
              onClick={() => remove(exam._id)}
              className="text-red-600 text-sm"
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-[420px]">
            <div className="text-center mb-4">
              <img src="/ERW.png" className="h-12 mx-auto mb-2" />
              <h2 className="text-xl font-bold">Create Exam</h2>
            </div>

            <form onSubmit={submit} className="space-y-4">
              <input
                name="title"
                placeholder="Exam Title"
                value={form.title}
                onChange={handleChange}
                className="w-full p-2 border rounded bg-white"
                required
              />

              <select
                name="categoryId"
                value={form.categoryId}
                onChange={handleChange}
                className="w-full p-2 border rounded bg-white"
                required
              >
                <option value="">Select Category</option>
                {categories.map(cat => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
              </select>

              <input
                type="datetime-local"
                name="launchAt"
                value={form.launchAt}
                onChange={handleChange}
                className="w-full p-2 border rounded bg-white"
                required
              />

              <input
                type="number"
                name="duration"
                value={form.duration}
                onChange={handleChange}
                className="w-full p-2 border rounded bg-white"
              />

              <p className="text-xs text-gray-500">
                ⚠ Max 35 questions auto selected
              </p>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="px-4 py-2 border rounded"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-4 py-2 text-white rounded"
                  style={{
                    background:
                      "linear-gradient(135deg,rgb(101,73,133),rgb(150,120,190))"
                  }}
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
