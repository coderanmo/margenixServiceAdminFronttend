import axios from "axios";
import React, { useEffect, useState } from "react";

export default function CompleteWork() {
  const apiBaseUrlWeb = import.meta.env.VITE_APIBASEURLADMIN;

  const [serviceData, setServiceData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getOrder = async () => {
    try {
      const response = await axios.get(
        `${apiBaseUrlWeb}services/all-work`
      );
      setServiceData(response.data?.data || []);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch service data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getOrder();
  }, []);

  if (loading) {
    return (
      <div className="p-6 text-center text-gray-600">
        Loading services...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-center text-red-600">
        {error}
      </div>
    );
  }

  return (
    <div className="p-4 w-full">
      <h2 className="text-xl font-semibold mb-4 text-center">
        Query Table
      </h2>

      <div className="overflow-x-auto shadow-lg rounded-2xl">
        <table className="min-w-full bg-white rounded-2xl">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="p-4 text-left text-sm font-medium">
                Ques Name
              </th>
              <th className="p-4 text-left text-sm font-medium">
                User Name
              </th>
              <th className="p-4 text-left text-sm font-medium">
                User Phone
              </th>
              <th className="p-4 text-left text-sm font-medium">
                Service
              </th>
              <th className="p-4 text-left text-sm font-medium">
                Helper Name
              </th>
              <th className="p-4 text-left text-sm font-medium">
                Helper Phone
              </th>
              <th className="p-4 text-left text-sm font-medium">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {serviceData.length === 0 ? (
              <tr>
                <td
                  colSpan="7"
                  className="p-4 text-center text-gray-500"
                >
                  No data available
                </td>
              </tr>
            ) : (
              serviceData.map((item) => (
                <tr
                  key={item._id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="p-4 text-sm">
                    {item.serviceType}
                  </td>

                  <td className="p-4 text-sm">
                    {item.clientId?.userName || "N/A"}
                  </td>

                  <td className="p-4 text-sm">
                    {item.clientId?.userPhone || "N/A"}
                  </td>

                  <td className="p-4 text-sm">
                    {item.serviceType}
                  </td>

                  <td className="p-4 text-sm">
                    {item.helperId?.helperName || "Not Assigned"}
                  </td>

                  <td className="p-4 text-sm">
                    {item.helperId?.helperPhone || "-"}
                  </td>

                  <td className="p-4 text-sm">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold
                        ${
                          item.status === "accepted"
                            ? "bg-green-200 text-green-700"
                            : ""
                        }
                        ${
                          item.status === "pending"
                            ? "bg-red-200 text-red-700"
                            : ""
                        }
                        ${
                          item.status === "completed"
                            ? "bg-yellow-200 text-yellow-700"
                            : ""
                        }
                      `}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
