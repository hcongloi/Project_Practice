import React from "react";

const UserTable = ({ users }) => {
  if (!users || users.length === 0) {
    return <p className="text-center text-gray-500">No users available.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-200">
        <thead>
          <tr>
            <th className="px-6 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-sm font-semibold text-gray-700">
              ID
            </th>
            <th className="px-6 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-sm font-semibold text-gray-700">
              Username
            </th>
            <th className="px-6 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-sm font-semibold text-gray-700">
              Email
            </th>
            <th className="px-6 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-sm font-semibold text-gray-700">
              Create At
            </th>
            <th className="px-6 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-sm font-semibold text-gray-700">
              Role
            </th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 border-b border-gray-200 text-sm text-gray-900">
                {user.id}
              </td>
              <td className="px-6 py-4 border-b border-gray-200 text-sm text-gray-900">
                {user.username}
              </td>
              <td className="px-6 py-4 border-b border-gray-200 text-sm text-gray-900">
                {user.email}
              </td>
              <td className="px-6 py-4 border-b border-gray-200 text-sm text-gray-900">
                {new Date(user.created_at).toLocaleDateString()}
              </td>
              <td className="px-6 py-4 border-b border-gray-200 text-sm text-gray-900">
                {user.role}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default UserTable;
