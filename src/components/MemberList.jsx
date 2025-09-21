import React, { useState } from "react";

export default function MemberList({ members, onDelete, onUpdate }) {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  const startEdit = member => {
    setEditingId(member.id);
    setEditForm(member);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setEditForm(f => ({ ...f, [name]: value }));
  };

  const saveEdit = () => {
    onUpdate(editForm);
    setEditingId(null);
    setEditForm({});
  };

  return (
    <div className="flex justify-center w-full px-4">
      <div className="w-full max-w-screen-lg">
        {members.length === 0 && <p className="text-center text-gray-500">ไม่มีสมาชิกในระบบ</p>}
        <div className="space-y-6">
          {members.map(member => (
            <div
              key={member.id}
              className="border rounded-lg p-4 flex flex-col md:flex-row gap-4 items-center bg-primaryBlue text-white"
            >
              {/* รูปถ่าย */}
              <img
                src={member.photoUrl}
                alt={`${member.prefix} ${member.firstName}`}
                className="w-24 h-32 object-cover rounded-md border-2 border-primaryYellow flex-shrink-0"
              />

              {/* ข้อมูล */}
              <div className="flex-1 w-full">
                {editingId === member.id ? (
                  <>
                    <div className="flex flex-wrap gap-2 mb-2">
                      <input
                        type="text"
                        name="prefix"
                        value={editForm.prefix}
                        onChange={handleChange}
                        placeholder="คำนำหน้า"
                        className="border rounded p-1 w-24 text-black"
                      />
                      <input
                        type="text"
                        name="firstName"
                        value={editForm.firstName}
                        onChange={handleChange}
                        placeholder="ชื่อ"
                        className="border rounded p-1 flex-grow text-black"
                      />
                      <input
                        type="text"
                        name="lastName"
                        value={editForm.lastName}
                        onChange={handleChange}
                        placeholder="นามสกุล"
                        className="border rounded p-1 flex-grow text-black"
                      />
                    </div>
                    <textarea
                      name="bio"
                      value={editForm.bio}
                      onChange={handleChange}
                      placeholder="ประวัติการทำงาน"
                      className="border rounded p-1 w-full text-black mb-2"
                      rows={3}
                    />
                    <textarea
                      name="achievements"
                      value={editForm.achievements}
                      onChange={handleChange}
                      placeholder="ผลงานที่ผ่านมา"
                      className="border rounded p-1 w-full text-black mb-2"
                      rows={2}
                    />
                    <input
                      type="text"
                      name="ministerPosition"
                      value={editForm.ministerPosition}
                      onChange={handleChange}
                      placeholder="ตำแหน่งรัฐมนตรี"
                      className="border rounded p-1 w-full mb-2 text-black"
                    />
                    <input
                      type="text"
                      name="ministry"
                      value={editForm.ministry}
                      onChange={handleChange}
                      placeholder="กระทรวง"
                      className="border rounded p-1 w-full mb-2 text-black"
                    />
                    <input
                      type="text"
                      name="party"
                      value={editForm.party}
                      onChange={handleChange}
                      placeholder="สังกัดพรรคการเมือง"
                      className="border rounded p-1 w-full mb-2 text-black"
                    />

                    <div className="flex gap-2">
                      <button
                        onClick={saveEdit}
                        className="bg-primaryYellow text-primaryBlue px-3 py-1 rounded hover:bg-yellow-400 transition"
                      >
                        บันทึก
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="bg-gray-300 text-gray-700 px-3 py-1 rounded hover:bg-gray-400 transition"
                      >
                        ยกเลิก
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <h2 className="text-xl font-semibold">
                      {member.prefix} {member.firstName} {member.lastName}
                    </h2>
                    <p><strong>ประวัติการทำงาน:</strong> {member.bio}</p>
                    {member.achievements && <p><strong>ผลงานที่ผ่านมา:</strong> {member.achievements}</p>}
                    {member.ministerPosition && <p><strong>ตำแหน่งรัฐมนตรี:</strong> {member.ministerPosition}</p>}
                    {member.ministry && <p><strong>กระทรวง:</strong> {member.ministry}</p>}
                    <p><strong>สังกัดพรรคการเมือง:</strong> {member.party}</p>

                    <div className="mt-2 flex gap-2">
                      <button
                        onClick={() => startEdit(member)}
                        className="bg-primaryYellow text-primaryBlue px-3 py-1 rounded hover:bg-yellow-400 transition"
                      >
                        แก้ไข
                      </button>
                      <button
                        onClick={() => onDelete(member.id)}
                        className="bg-red-600 px-3 py-1 rounded hover:bg-red-700 transition"
                      >
                        ลบ
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
