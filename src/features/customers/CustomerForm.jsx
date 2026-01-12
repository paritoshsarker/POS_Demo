import React, { useState } from 'react';
import { useQuery } from "@tanstack/react-query";
import { toast } from 'react-toastify';

import { format } from 'date-fns';

import { useCustomers } from '../customers/hooks/useCustomers';



const CustomerForm = ({ initialData, mode = 'add', onSubmit }) => {


    const DateComponent = ({ params }) => {
        const formattedDate = format(new Date(params), "MMM dd, yyyy");

        return { formattedDate };
    };


    const [formData, setFormData] = useState(initialData || {
        customerID: 0,
        name: '',
        email: '',
        phone: '',
        address: '',
        createdAt: DateComponent


    });

    const [loading, setLoading] = useState(false);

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
                customerID: 0,
                name: '',
                email: '',
                phone: '',
                address: '',
                createdAt: DateComponent

            });
        }

    }

    return (
        <div className='container-fluid py-4'>
            <div className="card p-3">
                <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                        {/* Product Name */}
                        <div className="col-12 col-sm-6">
                            <label className="form-label">Customer Name</label>
                            <input
                                type="text"
                                className="form-control"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>



                        {/* Quantity Per Unit */}
                        <div className="col-12 col-sm-6">
                            <label className="form-label">Phone</label>
                            <input
                                type="text"
                                className="form-control"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                        </div>

                        {/* Unit Price */}
                        <div className="col-12 col-sm-6">
                            <label className="form-label">Email</label>
                            <input
                                type="text"
                                className="form-control"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="col-12 col-sm-6">
                            <label className="form-label">Address</label>
                            <textarea
                                type="text"
                                className="form-control"
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                            />
                        </div>


                        <div className="col-12 col-sm-6">
                            <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                                {loading ? 'Saving...' : mode === "edit" ? "Update Customer" : "Add Customer"}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default CustomerForm;