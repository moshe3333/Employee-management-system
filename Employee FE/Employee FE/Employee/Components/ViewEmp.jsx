import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
    Box,
    Typography,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Button,
    Stack,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

const ViewEmp = () => {
    const [employees, setEmployees] = useState([]);
    const [deleteId, setDeleteId] = useState(null);
    const navigate = useNavigate();

    const fetchEmployees = () => {
        axios.get('http://localhost:8080/get')
            .then(res => setEmployees(res.data))
            .catch(err => console.error('Error fetching employees:', err));
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    const handleDeleteClick = (id) => {
        setDeleteId(id);
    };

    const handleDeleteConfirm = () => {
        axios.delete(`http://localhost:8080/delete/${deleteId}`)
            .then(() => {
                setDeleteId(null);
                fetchEmployees();
            })
            .catch(err => console.error('Error deleting employee:', err));
    };

    const handleDeleteCancel = () => {
        setDeleteId(null);
    };

    const handleUpdateClick = (id) => {
        navigate(`/update/${id}`);
    };

    return (
        <Box sx={{ mt: 5, mx: 'auto', maxWidth: 900 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Typography variant="h5" gutterBottom>
                    Employee List
                </Typography>

                {/* Add Employee Button */}
                <Button
                    variant="contained"
                    color="primary"
                    onClick={() => navigate('/')}
                >
                    Add Employee
                </Button>
            </Stack>

            <TableContainer component={Paper} elevation={3}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell><strong>ID</strong></TableCell>
                            <TableCell><strong>Name</strong></TableCell>
                            <TableCell><strong>Role</strong></TableCell>
                            <TableCell><strong>Salary</strong></TableCell>
                            <TableCell align="center"><strong>Actions</strong></TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {employees.map((emp) => (
                            <TableRow key={emp.id}>
                                <TableCell>{emp.id}</TableCell>
                                <TableCell>{emp.name}</TableCell>
                                <TableCell>{emp.role}</TableCell>
                                <TableCell>{emp.salary}</TableCell>
                                <TableCell align="center">
                                    <Stack direction="row" spacing={1} justifyContent="center">
                                        <Button
                                            variant="outlined"
                                            color="primary"
                                            size="small"
                                            onClick={() => handleUpdateClick(emp.id)}
                                        >
                                            Update
                                        </Button>

                                        <Button
                                            variant="outlined"
                                            color="error"
                                            size="small"
                                            onClick={() => handleDeleteClick(emp.id)}
                                        >
                                            Delete
                                        </Button>
                                    </Stack>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog
                open={Boolean(deleteId)}
                onClose={handleDeleteCancel}
            >
                <DialogTitle>Confirm Delete</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Are you sure you want to delete this employee? This action cannot be undone.
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleDeleteCancel}>Cancel</Button>
                    <Button onClick={handleDeleteConfirm} color="error">Delete</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default ViewEmp;
