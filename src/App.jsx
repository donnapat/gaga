import React, { useState } from "react";
import MemberForm from "./components/MemberForm";
import MemberList from "./components/MemberList";

export default function App() {
  const [members, setMembers] = useState([]);

  const addMember = (member) => {
    setMembers([...members, { id: Date.now(), ...member }]);
  };

  const deleteMember = (id) => {
    setMembers(members.filter(m => m.id !== id));
  };

  const updateMember = (updatedMember) => {
    setMembers(members.map(m => (m.id === updatedMember.id ? updatedMember : m)));
  };

  return (
    <div className="w-screen min-h-screen bg-primaryBlue text-white flex flex-col">
      <div className="flex-grow w-full p-4 sm:p-6 md:p-8 lg:p-12">
        <div className="w-full h-full bg-white text-black rounded-lg p-6 shadow-lg">
          <h1 className="text-3xl font-bold text-primaryYellow mb-6 text-center">
            รายชื่อสมาชิกสภาผู้แทนราษฎร
          </h1>
          <MemberForm onAdd={addMember} />
          <MemberList members={members} onDelete={deleteMember} onUpdate={updateMember} />
        </div>
      </div>
    </div>
  );
}
