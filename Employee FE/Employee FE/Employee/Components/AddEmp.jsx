import React, { useState } from 'react';
import axios from 'axios';
import {
    Box,
    TextField,
    Button,
    Typography,
    Paper,
    Stack
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

const AddEmp = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        id: '',
        name: '',
        role: '',
        salary: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post('http://localhost:8080/add', formData)
            .then(res => {
                alert('Employee added successfully!');
                setFormData({ id: '', name: '', role: '', salary: '' });
            })
            .catch(err => {
                console.error('Error adding employee:', err);
            });
    };

    return (
        <Box
            component={Paper}
            elevation={3}
            sx={{
                maxWidth: 400,
                mx: 'auto',
                mt: 5,
                p: 4,
                borderRadius: 2,
                backgroundColor: '#f9f9f9'
            }}
        >
            <Typography variant="h5" gutterBottom align="center">
                Add Employee
            </Typography>

            <form onSubmit={handleSubmit}>
                
                <TextField
                    label="Name"
                    name="name"
                    fullWidth
                    margin="normal"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />
                <TextField
                    label="Role"
                    name="role"
                    fullWidth
                    margin="normal"
                    value={formData.role}
                    onChange={handleChange}
                    required
                />
                <TextField
                    label="Salary"
                    name="salary"
                    fullWidth
                    margin="normal"
                    value={formData.salary}
                    onChange={handleChange}
                    required
                />
                <Stack spacing={2} sx={{ mt: 2 }}>
                    <Button
                        variant="contained"
                        color="primary"
                        type="submit"
                        fullWidth
                    >
                        Add Employee
                    </Button>

                    {/* New button to navigate to View Employees page */}
                    <Button
                        variant="outlined"
                        color="primary"
                        fullWidth
                        onClick={() => navigate('/view')}
                    >
                        View Employees
                    </Button>

                </Stack>
            </form>
        </Box>
    );
};

export default AddEmp;
