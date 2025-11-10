// import React from "react";
// import { Mail, Edit, Trash2, Eye, Send, FileText } from "lucide-react";

// const TemplateTable = ({ templates, onEdit, onDelete, onPreview, onSend }) => {
//   return (
//     <div className="overflow-x-auto">
//       <table className="w-full">
//         <thead>
//           <tr className="border-b-2 border-gray-200">
//             <th className="text-left py-4 px-4 font-semibold text-gray-700">
//               Template Name
//             </th>
//             <th className="text-left py-4 px-4 font-semibold text-gray-700">
//               Subject
//             </th>
//             <th className="text-left py-4 px-4 font-semibold text-gray-700">
//               Body
//             </th>
//             <th className="text-right py-4 px-4 font-semibold text-gray-700">
//               Actions
//             </th>
//           </tr>
//         </thead>
//         <tbody>
//           {templates.length === 0 ? (
//             <tr>
//               <td colSpan="4" className="py-8 text-center text-gray-500">
//                 <FileText className="w-12 h-12 mx-auto mb-3 opacity-50" />
//                 <p>No templates found. Create your first template!</p>
//               </td>
//             </tr>
//           ) : (
//             templates.map((template, index) => (
//               <tr
//                 key={index}
//                 className="border-b border-gray-100 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-colors"
//               >
//                 <td className="py-4 px-4">
//                   <div className="flex items-center gap-3">
//                     <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
//                       <Mail className="w-5 h-5 text-white" />
//                     </div>
//                     <span className="font-semibold text-gray-800">
//                       {template.name}
//                     </span>
//                   </div>
//                 </td>
//                 <td className="py-4 px-4 text-gray-600 max-w-xs truncate">
//                   {template.subject}
//                 </td>
//                 <td className="py-4 px-4">
//                   <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
//                     {template.body}
//                   </span>
//                 </td>
//                 <td className="py-4 px-4">
//                   <div className="flex items-center justify-end gap-2">
//                     <button
//                       onClick={() => onPreview(template)}
//                       className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
//                       title="Preview"
//                     >
//                       <Eye className="w-4 h-4" />
//                     </button>
//                     <button
//                       onClick={() => onEdit(template)}
//                       className="p-2 bg-purple-100 text-purple-600 rounded-lg hover:bg-purple-200 transition-colors"
//                       title="Edit"
//                     >
//                       <Edit className="w-4 h-4" />
//                     </button>
//                     <button
//                       onClick={() => onSend(template)}
//                       className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors"
//                       title="Send Test"
//                     >
//                       <Send className="w-4 h-4" />
//                     </button>
//                     <button
//                       onClick={() => onDelete(template.name)}
//                       className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
//                       title="Delete"
//                     >
//                       <Trash2 className="w-4 h-4" />
//                     </button>
//                   </div>
//                 </td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default TemplateTable;
import React from "react";
import { Mail, Edit, Trash2, Eye, Send, FileText } from "lucide-react";

const TemplateTable = ({ templates, onEdit, onDelete, onPreview, onSend }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b-2 border-gray-200">
            <th className="text-left py-4 px-4 font-semibold text-gray-700">
              Template Name
            </th>
            <th className="text-left py-4 px-4 font-semibold text-gray-700">
              Subject
            </th>
            <th className="text-left py-4 px-4 font-semibold text-gray-700">
              Body
            </th>
            <th className="text-right py-4 px-4 font-semibold text-gray-700">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {templates.length === 0 ? (
            <tr>
              <td colSpan="4" className="py-8 text-center text-gray-500">
                <FileText className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No templates found. Create your first template!</p>
              </td>
            </tr>
          ) : (
            templates.map((template, index) => (
              <tr
                key={index}
                className="border-b border-gray-100 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-colors"
              >
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-semibold text-gray-800">
                      {template.name}
                    </span>
                  </div>
                </td>
                <td className="py-4 px-4 text-gray-600 max-w-xs truncate">
                  {template.subject}
                </td>
                <td className="py-4 px-4 text-gray-600 max-w-xs truncate">
                  <span
                    className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full cursor-help"
                    title={template.body}
                  >
                    {template.body.length > 40
                      ? `${template.body.slice(0, 40)}...`
                      : template.body}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onPreview(template)}
                      className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                      title="Preview"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onEdit(template)}
                      className="p-2 bg-purple-100 text-purple-600 rounded-lg hover:bg-purple-200 transition-colors"
                      title="Edit"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onSend(template)}
                      className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors"
                      title="Send Test"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDelete(template.name)}
                      className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TemplateTable;
