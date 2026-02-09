"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

export default function MCQBuilder() {

    const searchParams = useSearchParams();
    const categoryId = searchParams.get("categoryId");

    const [questions, setQuestions] = useState([]);
    const [open, setOpen] = useState(false);

    const [form, setForm] = useState({
        question: "",
        options: ["", "", "", ""],
        correctAnswer: 0
    });

    const [editId, setEditId] = useState(null);


  /* ================= TOKEN ================= */
  const getToken = () => localStorage.getItem("token");

    /* ================= LOAD ================= */
    const load = async () => {
        if (!categoryId) return;

        const res = await fetch(
            `/api/admin/questions?categoryId=${categoryId}`,{
                headers: {
                    Authorization: `Bearer ${getToken()}`
                }
            }
        );

        const data = await res.json();
        setQuestions(data);
    };

    useEffect(() => {
        load();
    }, [categoryId]);

    /* ================= INPUT ================= */
    const changeOption = (i, val) => {
        const arr = [...form.options];
        arr[i] = val;
        setForm({ ...form, options: arr });
    };

    /* ================= SUBMIT ================= */
    const submit = async e => {
        e.preventDefault();

        await fetch("/api/admin/questions", {
            method: editId ? "PUT" : "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${getToken()}`
            },
            body: JSON.stringify({
                id: editId,
                ...form,
                categoryId // ✅ attach category
            })
        });

        setForm({
            question: "",
            options: ["", "", "", ""],
            correctAnswer: 0
        });

        setEditId(null);
        setOpen(false);

        load();
    };

    /* ================= EDIT ================= */
    const edit = q => {
        setForm({
            question: q.question,
            options: q.options,
            correctAnswer: q.correctAnswer
        });

        setEditId(q._id);
        setOpen(true);
    };

    /* ================= DELETE ================= */
    const remove = async id => {
        if (!confirm("Delete this question?")) return;

        await fetch("/api/admin/questions", {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${getToken()}`
            },
            body: JSON.stringify({
                id,
                categoryId
            })
        });

        load();
    };

    /* ================= NO CATEGORY ================= */
    if (!categoryId) {
        return (
            <div className="p-10 text-center text-red-600">
                ❌ Category not selected
            </div>
        );
    }

    return (
        <div className="p-6 min-h-screen bg-gray-100">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-6 bg-white p-4 rounded shadow">

                <div className="flex items-center gap-3">
                    <img src="/ERW.png" className="h-9" />
                    <h1 className="text-xl font-bold">MCQ Builder</h1>
                </div>

                <button
                    onClick={() => {
                        setOpen(true);
                        setEditId(null);
                        setForm({
                            question: "",
                            options: ["", "", "", ""],
                            correctAnswer: 0
                        });
                    }}
                    className="px-4 py-2 text-white rounded"
                    style={{
                        background:
                            "linear-gradient(135deg, rgb(101,73,133), rgb(150,120,190))"
                    }}
                >
                    + Add Question
                </button>

            </div>

            {/* EMPTY */}
            {questions.length === 0 && !open && (
                <div className="bg-white p-10 rounded shadow text-center">

                    <img src="/ERW.png" className="h-14 mx-auto mb-3" />

                    <p className="text-gray-600 mb-4">
                        No questions in this category
                    </p>

                    <button
                        onClick={() => setOpen(true)}
                        className="px-4 py-2 text-white rounded"
                        style={{
                            background:
                                "linear-gradient(135deg, rgb(101,73,133), rgb(150,120,190))"
                        }}
                    >
                        Add First Question
                    </button>

                </div>
            )}


            {/* LIST */}
            <div className="space-y-6">

                {/* Stats */}
                <div className="bg-white p-4 rounded-xl shadow flex justify-between items-center">

                    <h2 className="font-semibold text-gray-700">
                        Total Questions: {questions.length}
                    </h2>

                    <span className="text-sm text-purple-600 font-medium">
                        Category Linked
                    </span>

                </div>

                {/* Questions */}
                {questions.map((q, i) => (
                    <div
                        key={q._id}
                        className="
        bg-white
        p-6
        rounded-xl
        shadow
        hover:shadow-lg
        transition
        border-l-4
      "
                        style={{
                            borderColor: "rgb(101,73,133)"
                        }}
                    >

                        {/* Header */}
                        <div className="flex justify-between items-start mb-3">

                            <h3 className="font-semibold text-gray-800 leading-relaxed">

                                Q{i + 1}. {q.question}

                            </h3>

                            <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">
                                MCQ
                            </span>

                        </div>

                        {/* Options */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">

                            {q.options.map((op, idx) => (
                                <div
                                    key={idx}
                                    className={`
              flex items-center gap-2
              px-3 py-2
              rounded-lg
              border
              text-sm
              ${q.correctAnswer === idx
                                            ? "bg-green-100 border-green-500 text-green-800"
                                            : "bg-gray-50 border-gray-300 text-gray-700"
                                        }
            `}
                                >

                                    <span className="font-semibold">
                                        {String.fromCharCode(65 + idx)}.
                                    </span>

                                    <span>{op}</span>

                                    {q.correctAnswer === idx && (
                                        <span className="ml-auto text-xs bg-green-600 text-white px-2 py-0.5 rounded">
                                            Correct
                                        </span>
                                    )}

                                </div>
                            ))}

                        </div>

                        {/* Actions */}
                        <div className="flex justify-end gap-5 mt-4 text-sm">

                            <button
                                onClick={() => edit(q)}
                                className="text-blue-600 font-medium hover:underline"
                            >
                                ✏️ Edit
                            </button>

                            <button
                                onClick={() => remove(q._id)}
                                className="text-red-600 font-medium hover:underline"
                            >
                                🗑️ Delete
                            </button>

                        </div>

                    </div>
                ))}

            </div>

            {/* MODAL */}
            {open && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

                    <div className="bg-white p-6 rounded w-[500px]">

                        <div className="text-center mb-4">

                            <img src="/ERW.png" className="h-12 mx-auto mb-2" />

                            <h2 className="font-bold text-lg">
                                {editId ? "Edit Question" : "Add Question"}
                            </h2>

                        </div>

                        <form onSubmit={submit} className="space-y-3">

                            {/* Question */}
                            <input
                                value={form.question}
                                onChange={e =>
                                    setForm({ ...form, question: e.target.value })
                                }
                                placeholder="Question"
                                className="w-full p-2 border rounded bg-white text-gray-900"
                                required
                            />

                            {/* Options */}
                            {form.options.map((op, i) => (
                                <input
                                    key={i}
                                    value={op}
                                    onChange={e => changeOption(i, e.target.value)}
                                    placeholder={`Option ${i + 1}`}
                                    className="w-full p-2 border rounded bg-white text-gray-900"
                                    required
                                />
                            ))}

                            {/* Correct */}
                            <select
                                value={form.correctAnswer}
                                onChange={e =>
                                    setForm({
                                        ...form,
                                        correctAnswer: Number(e.target.value)
                                    })
                                }
                                className="w-full p-2 border rounded bg-white text-gray-900"
                            >
                                <option value={0}>Correct: Option 1</option>
                                <option value={1}>Correct: Option 2</option>
                                <option value={2}>Correct: Option 3</option>
                                <option value={3}>Correct: Option 4</option>
                            </select>

                            {/* Buttons */}
                            <div className="flex justify-end gap-3 pt-2">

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
                                            "linear-gradient(135deg, rgb(101,73,133), rgb(150,120,190))"
                                    }}
                                >
                                    Save
                                </button>

                            </div>

                        </form>

                    </div>

                </div>
            )}

        </div>
    );
}
