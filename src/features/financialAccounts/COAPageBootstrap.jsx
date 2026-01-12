import React, { useState, useEffect } from "react";
import { useAccounts } from "./hooks/useAccounts";
import { Link } from "react-router-dom";

const COAPageBootstrap = () => {
  const { data, isLoading, error, deleteMutation } = useAccounts();
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("");
  const [accountsByType, setAccountsByType] = useState({});

  // Group accounts by AccountType when data changes
  useEffect(() => {
    if (data) {
      const grouped = data.reduce((acc, item) => {
        if (!acc[item.accountType]) acc[item.accountType] = [];
        acc[item.accountType].push(item);
        return acc;
      }, {});
      setAccountsByType(grouped);
    }
  }, [data]);

  const handleAddAccount = (newAccount) => {
    setAccountsByType((prev) => {
      const updated = { ...prev };
      if (!updated[newAccount.type]) updated[newAccount.type] = [];
      updated[newAccount.type].push(newAccount);
      return updated;
    });
  };

  const handleDelete = (id, type) => {
    if (window.confirm("Are you sure you want to delete this account?")) {
      deleteMutation.mutate(id, {
        onSuccess: () => {
          setAccountsByType((prev) => {
            const updated = { ...prev };
            updated[type] = updated[type].filter((a) => a.id !== id);
            return updated;
          });
        },
      });
    }
  };

  if (isLoading) return <div className="container mt-4">Loading accounts...</div>;
  if (error) return <div className="container mt-4 text-danger">Error loading accounts</div>;

  return (
    <div className="container mt-4">
      <h3>Chart of Accounts</h3>

      <div className="accordion mt-3" id="coaAccordion">
        {Object.keys(accountsByType).map((type, index) => (
          <div className="accordion-item" key={type}>
            <h2 className="accordion-header" id={`heading${index}`}>
              <button
                className="accordion-button"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#collapse${index}`}
                aria-expanded="true"
                aria-controls={`collapse${index}`}
              >
                {type} Accounts
              </button>
            </h2>
            <div
              id={`collapse${index}`}
              className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`}
              aria-labelledby={`heading${index}`}
              data-bs-parent="#coaAccordion"
            >
              <div className="accordion-body">
                <ul className="list-group mb-2">
                  {accountsByType[type].map((acc) => (
                    <li className="list-group-item d-flex justify-content-between align-items-center" key={acc.id}>
                      <div>
                        {acc.accountName}{" "}
                        {acc.bankName && <span className="badge bg-secondary ms-2">Bank: {acc.bankName}</span>}
                        {acc.openingBalance && (
                          <span className="badge bg-info ms-2">Balance: {acc.openingBalance}</span>
                        )}
                      </div>
                      {(type === "Cash" || type === "Bank") && (
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(acc.id, type)}
                        >
                          Delete
                        </button>
                      )}
                    </li>
                  ))}
                </ul>

              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default COAPageBootstrap;
