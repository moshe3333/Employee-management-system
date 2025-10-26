import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
    Box,
    TextField,
    Button,
    Typography,
    Paper,
    Stack,
    CircularProgress,
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';

const UpdateEmp = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        id: '',
        name: '',
        role: '',
        salary: ''
    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch employee data by id
        axios.get(`http://localhost:8080/get/${id}`)
            .then(res => {
                setFormData(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching employee:', err);
                setLoading(false);
            });
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.put(`http://localhost:8080/update`, formData)
            .then(() => {
                alert('Employee updated successfully!');
                navigate('/view');
            })
            .catch(err => {
                console.error('Error updating employee:', err);
            });
    };

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
                <CircularProgress />
            </Box>
        );
    }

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
                Update Employee
            </Typography>

            <form onSubmit={handleSubmit}>
                <TextField
                    label="ID"
                    name="id"
                    fullWidth
                    margin="normal"
                    value={formData.id}
                    disabled
                />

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
                        Update Employee
                    </Button>

                    <Button
                        variant="outlined"
                        fullWidth
                        onClick={() => navigate('/view')}
                    >
                        Cancel
                    </Button>
                </Stack>
            </form>
        </Box>
    );
};

export default UpdateEmp;
