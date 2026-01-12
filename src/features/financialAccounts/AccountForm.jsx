import React, { useState, useEffect } from 'react';

function AccountForm({ initialData, mode = "add", onSubmit }) {

    const [formData, setFormData] = useState(initialData || {
        accountId: 0,
        accountName: "",
        accountType: "",
        balance: 0
    });

    const [loading, setLoading] = useState(false);

    const accountTypeList = [
        "Asset"
    ];

    const handleChange = (e) => {
        const { name, value, type } = e.target;
        setFormData({
            ...formData,
            [name]: type === "number" ? Number(value) : value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        onSubmit(formData);
        if (mode == 'add') {
            setFormData({
                accountId: 0,
                accountName: "",
                accountType: "Asset",
                balance: 0
            });
        }
    }


    return (
        <div className="card p-3">
            <form onSubmit={handleSubmit}>
                {/* Account Name */}
                <div className="row mb-3">
                    <div className="col-sm-12 col-md-4">
                        <label className="form-label">Account Name(Bank or Cash)</label>
                        <input
                            type="text"
                            className="form-control"
                            name="accountName"
                            value={formData.accountName}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                {/* Account Type */}
                {/* <div className="row mb-3">
                    <div className="col-sm-12 col-md-4">
                        <label className="form-label">Account Type</label>
                        <select
                            className="form-select"
                            name="accountType"
                            value={formData.accountType}
                            onChange={handleChange}
                        >
                            <option value="">Select Account Type</option>
                            {accountTypeList.map((ac, i) => (
                                <option key={i} value={ac}>
                                    {ac}
                                </option>
                            ))}
                        </select>
                    </div>
                </div> */}

                {/* Balance */}
                <div className="row mb-3">
                    <div className="col-sm-12 col-md-4">
                        <label className="form-label">Balance</label>
                        <input
                            type="number"
                            className="form-control"
                            name="balance"
                            value={formData.balance}
                            onChange={handleChange}
                            readOnly={mode === "edit"}
                        />
                    </div>
                </div>

                {/* Submit Button */}
                <div className="row">
                    <div className="col-sm-12 col-md-4">
                        <button
                            type="submit"
                            className="btn btn-primary w-100"
                            disabled={loading}
                        >
                            {loading ? "Saving..." : mode === "edit" ? "Update Account" : "Add Account"}
                        </button>
                    </div>
                </div>
            </form>

        </div>
    );
}

export default AccountForm;