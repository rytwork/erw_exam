"use client";

import { useEffect, useState } from "react";

export default function CategoriesPage() {

    const [categories, setCategories] = useState([]);
    const [open, setOpen] = useState(false);

    const [form, setForm] = useState({
        name: "",
        thumbnailUrl: ""
    });

    const [editId, setEditId] = useState(null);

    /* ================= TOKEN ================= */
    const getToken = () => localStorage.getItem("token");

    /* ================= LOAD ================= */
    const load = async () => {
        const res = await fetch("/api/admin/categories",
            {
                headers: {
                    Authorization: `Bearer ${getToken()}`
                }
            }
        );
        const data = await res.json();
        setCategories(data);
    };

    useEffect(() => {
        load();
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

        await fetch("/api/admin/categories", {
            method: editId ? "PUT" : "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${getToken()}`
            },
            body: JSON.stringify({
                ...form,
                id: editId
            })
        });

        setForm({ name: "", thumbnailUrl: "" });
        setEditId(null);
        setOpen(false);

        load();
    };

    /* ================= EDIT ================= */
    const edit = cat => {
        setForm({
            name: cat.name,
            thumbnailUrl: cat.thumbnailUrl
        });

        setEditId(cat._id);
        setOpen(true);
    };

    /* ================= DELETE ================= */
    const remove = async id => {
        if (!confirm("Delete this category?")) return;

        await fetch("/api/admin/categories", {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${getToken()}`
            },
            body: JSON.stringify({ id })
        });

        load();
    };

    return (
        <div className="p-6 min-h-screen bg-gray-100">

            {/* ================= HEADER ================= */}
            <div className="flex justify-between items-center mb-8 bg-white p-4 rounded-xl shadow">

                {/* Logo + Title */}
                <div className="flex items-center space-x-3">

                    <img
                        src="/ERW.png"
                        className="h-10 w-auto"
                        alt="ERW Logo"
                    />

                    <h1 className="text-2xl font-bold text-gray-800">
                        Exam Categories
                    </h1>

                </div>

                {/* Add Button */}
                <button
                    onClick={() => {
                        setOpen(true);
                        setEditId(null);
                        setForm({ name: "", thumbnailUrl: "" });
                    }}
                    className="
            px-5 py-2
            rounded-lg
            text-white
            font-semibold
            shadow
            transition
            hover:scale-105
          "
                    style={{
                        background:
                            "linear-gradient(135deg, rgb(101,73,133), rgb(150,120,190))"
                    }}
                >
                    + Add Category
                </button>

            </div>

            {/* ================= EMPTY STATE ================= */}
            {categories.length === 0 && !open && (
                <div className="bg-white rounded-xl shadow p-10 text-center">

                    <img
                        src="/ERW.png"
                        className="h-16 mx-auto mb-4"
                        alt="ERW Logo"
                    />

                    <h2 className="text-xl font-semibold mb-2">
                        No Categories Yet
                    </h2>

                    <p className="text-gray-500 mb-6">
                        Start by creating your first exam category
                    </p>

                    <button
                        onClick={() => setOpen(true)}
                        className="px-5 py-2 rounded-lg text-white"
                        style={{
                            background:
                                "linear-gradient(135deg, rgb(101,73,133), rgb(150,120,190))"
                        }}
                    >
                        Create Category
                    </button>

                </div>
            )}

            {/* ================= CARDS ================= */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                {categories.map(cat => (
                    <div
                        key={cat._id}
                        onClick={() =>
                            window.location.href = `/admin/questions?categoryId=${cat._id}`
                        }
                        className="
              bg-white
              rounded-xl
              shadow
              overflow-hidden
              group
              hover:shadow-xl
              transition
            "
                    >

                        {/* Image */}
                        <div className="relative h-40 overflow-hidden">

                            <img
                                src={cat.thumbnailUrl}
                                alt={cat.name}
                                className="
                  w-full h-full object-cover
                  group-hover:scale-110
                  transition
                  duration-300
                "
                            />

                            {/* Overlay */}
                            <div className="
                absolute inset-0
                bg-black/40
                opacity-0
                group-hover:opacity-100
                transition
                flex
                items-center
                justify-center
                space-x-3
              ">

                                <button
                                    onClick={() => edit(cat)}
                                    className="bg-white px-3 py-1 rounded text-sm"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => remove(cat._id)}
                                    className="bg-red-500 text-white px-3 py-1 rounded text-sm"
                                >
                                    Delete
                                </button>

                            </div>

                        </div>

                        {/* Content */}
                        <div className="p-4">

                            <h3 className="font-semibold text-gray-800 truncate">
                                {cat.name}
                            </h3>

                        </div>

                    </div>
                ))}

            </div>

            {/* ================= MODAL ================= */}
            {open && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

                    <div className="bg-white rounded-xl shadow-xl w-[420px] p-6">

                        {/* Modal Header */}
                        <div className="flex flex-col items-center mb-4">

                            <img
                                src="/ERW.png"
                                className="h-12 mb-2"
                                alt="ERW Logo"
                            />

                            <h2 className="text-xl font-bold text-gray-800">
                                {editId ? "Edit Category" : "Add Category"}
                            </h2>

                            <p className="text-sm text-gray-500">
                                ERW Exams Category Manager
                            </p>

                        </div>

                        <form onSubmit={submit} className="space-y-4">

                            {/* Name */}
                            <input
                                name="name"
                                placeholder="Category Name"
                                value={form.name}
                                onChange={handleChange}
                                className="
                  w-full
                  px-4 py-2
                  border
                  border-gray-300
                  rounded-lg
                  bg-white
                  text-gray-900
                  placeholder-gray-400
                  focus:outline-none
                  focus:ring-2
                  focus:ring-purple-500
                  focus:border-purple-500
                  transition
                "
                                required
                            />

                            {/* Thumbnail */}
                            <input
                                name="thumbnailUrl"
                                placeholder="Thumbnail Image URL"
                                value={form.thumbnailUrl}
                                onChange={handleChange}
                                className="
                  w-full
                  px-4 py-2
                  border
                  border-gray-300
                  rounded-lg
                  bg-white
                  text-gray-900
                  placeholder-gray-400
                  focus:outline-none
                  focus:ring-2
                  focus:ring-purple-500
                  focus:border-purple-500
                  transition
                "
                                required
                            />

                            {/* Preview */}
                            {form.thumbnailUrl && (
                                <img
                                    src={form.thumbnailUrl}
                                    className="h-32 w-full object-cover rounded"
                                    alt="Preview"
                                />
                            )}

                            {/* Buttons */}
                            <div className="flex justify-end space-x-3 pt-2">

                                <button
                                    type="button"
                                    onClick={() => setOpen(false)}
                                    className="px-4 py-2 border rounded-lg"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="px-4 py-2 text-white rounded-lg"
                                    style={{
                                        background:
                                            "linear-gradient(135deg, rgb(101,73,133), rgb(150,120,190))"
                                    }}
                                >
                                    {editId ? "Update" : "Save"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>
            )}

        </div>
    );
}
