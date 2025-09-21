import React, { useState } from "react";
import { z } from "zod";

const memberSchema = z.object({
  prefix: z.string().min(1, "กรุณาเลือกคำนำหน้า"),
  firstName: z.string().min(1, "กรุณากรอกชื่อ"),
  lastName: z.string().min(1, "กรุณากรอกนามสกุล"),
  photoUrl: z.string().url("กรุณากรอก URL รูปถ่ายที่ถูกต้อง"),
  bio: z.string().min(1, "กรุณากรอกประวัติการทำงาน"),
  achievements: z.string().optional(),
  ministerPosition: z.string().optional(),
  ministry: z.string().optional(),
  party: z.string().min(1, "กรุณากรอกสังกัดพรรคการเมือง"),
});

const prefixes = ["นาย", "นางสาว", "นาง"];

export default function MemberForm({ onAdd }) {
  const [formData, setFormData] = useState({
    prefix: "",
    firstName: "",
    lastName: "",
    photoUrl: "",
    bio: "",
    achievements: "",
    ministerPosition: "",
    ministry: "",
    party: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(fd => ({ ...fd, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    try {
      const parsed = memberSchema.parse(formData);
      onAdd(parsed);
      setFormData({
        prefix: "",
        firstName: "",
        lastName: "",
        photoUrl: "",
        bio: "",
        achievements: "",
        ministerPosition: "",
        ministry: "",
        party: "",
      });
      setErrors({});
    } catch (err) {
      if (err.errors) {
        const errObj = {};
        err.errors.forEach(e => {
          errObj[e.path[0]] = e.message;
        });
        setErrors(errObj);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8 space-y-4 w-full">
      <div className="flex flex-wrap gap-4">
        <select
          name="prefix"
          value={formData.prefix}
          onChange={handleChange}
          className={`border p-2 rounded w-24 ${errors.prefix ? "border-red-500" : "border-gray-300"}`}
        >
          <option value="">คำนำหน้า</option>
          {prefixes.map(p => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>

        <input
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
          placeholder="ชื่อ"
          className={`border p-2 rounded flex-1 ${errors.firstName ? "border-red-500" : "border-gray-300"}`}
        />

        <input
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
          placeholder="นามสกุล"
          className={`border p-2 rounded flex-1 ${errors.lastName ? "border-red-500" : "border-gray-300"}`}
        />
      </div>

      <input
        name="photoUrl"
        value={formData.photoUrl}
        onChange={handleChange}
        placeholder="URL รูปถ่าย 2 นิ้ว"
        className={`border p-2 rounded w-full ${errors.photoUrl ? "border-red-500" : "border-gray-300"}`}
      />

      <textarea
        name="bio"
        value={formData.bio}
        onChange={handleChange}
        placeholder="ประวัติการทำงาน"
        className={`border p-2 rounded w-full ${errors.bio ? "border-red-500" : "border-gray-300"}`}
        rows={3}
      />

      <textarea
        name="achievements"
        value={formData.achievements}
        onChange={handleChange}
        placeholder="ผลงานที่ผ่านมา (ถ้ามี)"
        className="border p-2 rounded w-full"
        rows={2}
      />

      <div className="flex flex-wrap gap-4">
        <input
          name="ministerPosition"
          value={formData.ministerPosition}
          onChange={handleChange}
          placeholder="ตำแหน่งรัฐมนตรี"
          className="border p-2 rounded flex-1"
        />
        <input
          name="ministry"
          value={formData.ministry}
          onChange={handleChange}
          placeholder="กระทรวง"
          className="border p-2 rounded flex-1"
        />
      </div>

      <input
        name="party"
        value={formData.party}
        onChange={handleChange}
        placeholder="สังกัดพรรคการเมือง"
        className={`border p-2 rounded w-full ${errors.party ? "border-red-500" : "border-gray-300"}`}
      />

      <button type="submit" className="bg-primaryYellow text-primaryBlue font-bold py-2 px-4 rounded hover:bg-yellow-400 transition">
        เพิ่มสมาชิก
      </button>
    </form>
  );
}
