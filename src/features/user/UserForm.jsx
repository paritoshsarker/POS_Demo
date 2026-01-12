
import React, { useState } from 'react';
import { useQuery } from "@tanstack/react-query";
import { toast } from 'react-toastify';


import { useUser } from '../user/hooks/useUser';
import {
    Box,
    Button,
    TextField,
    Grid,
    Typography,
    Paper,
    MenuItem,
    Select,
    InputLabel,
    FormControl,
    FormControlLabel,
    Checkbox,
    CircularProgress,
} from "@mui/material";

const UserForm = ({ initialData, mode = 'add', onSubmit }) => {

    const [formData, setFormData] = useState(initialData || {
        id: 0,
        username: '',
        email: '',
        firstName: '',
        lastName: '',
        password: '',
        isActive: ''
    });

    //const { addMutation } = useCategorys();
    const [loading, setLoading] = useState(false);



    const handleChange = (e) => {
        const { name, value, type } = e.target;
        setFormData({
            ...formData,
            [name]: type === "number" ? Number(value) : value,
        });
    };

    const handleCheckboxChange = (e) => {
        setFormData({
            ...formData,
            isActive: e.target.checked,
        });
    };




    const handleSubmit = async (e) => {
        e.preventDefault();
        onSubmit(formData);
        if (mode == 'add') {
            setFormData({
                id: 0,
                username: '',
                email: '',
                firstName: '',
                lastName: '',
                password: '',
                isActive: ''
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
                            <label className="form-label">User Name</label>
                            <input
                                type="text"
                                className="form-control"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                required
                            />
                        </div>


                        <div className="col-12 col-sm-6">
                            <label className="form-label">First Name</label>
                            <input
                                className="form-control"
                                name="firstName"
                                value={formData.firstName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-12 col-sm-6">
                            <label className="form-label">Last Name</label>
                            <input
                                className="form-control"
                                name="lastName"
                                value={formData.lastName}
                                onChange={handleChange}
                                required
                            />
                        </div>


                        <div className="col-12 col-sm-6">
                            <label className="form-label">Email</label>
                            <input
                                className="form-control"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {mode == "add" &&
                            <div className="col-12 col-sm-6">
                                <label className="form-label">Password</label>
                                <input
                                    className="form-control"
                                    name="password"
                                    type='password'
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        }


                        <div className="col-12 col-sm-6 d-flex align-items-center">
                            <div className="form-check">
                                <input
                                    className="form-check-input"
                                    type="checkbox"
                                    name="isActive"
                                    checked={formData.isActive}
                                    onChange={handleCheckboxChange}
                                    id="discontinuedCheckbox"
                                />
                                <label className="form-check-label" htmlFor="discontinuedCheckbox">
                                    isActive
                                </label>
                            </div>
                        </div>

                    </div>

                    <div className="col-12 col-sm-6  mt-3">
                        <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                            {loading ? 'Saving...' : mode === "edit" ? "Update User" : "Add User"}
                        </button>
                    </div>

                </form>

            </div>

        </div>

    );
}

export default UserForm;