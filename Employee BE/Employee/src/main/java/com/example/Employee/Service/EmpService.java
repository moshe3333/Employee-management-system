package com.example.Employee.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.Employee.Emp.Employee;
import com.example.Employee.Repository.EmpRep;

@Service
public class EmpService {

	@Autowired
	EmpRep rep;

	public void save(Employee emp) {
		rep.save(emp);
	}

	public List<Employee> get() {
		return rep.findAll();
	}

	public void update(Employee emp) {

		if (emp.getId() != null && rep.existsById(emp.getId())) {
			rep.save(emp);
		} else {
			throw new RuntimeException("Employee with ID " + emp.getId() + " does not exist");
		}

	}

	public String delete(int id) {
		if (rep.existsById(id)) {
			rep.deleteById(id);
			return "Employee Deleted Succesfully";
		} 
		else {
			return "Employee with ID " + id + " does not exist";

		}

	}

}
