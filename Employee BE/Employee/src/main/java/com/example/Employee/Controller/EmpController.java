package com.example.Employee.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;

import com.example.Employee.Emp.Employee;
import com.example.Employee.Service.EmpService;

@RestController
@CrossOrigin(origins = "http://localhost:5173") 
public class EmpController {
	@Autowired
	EmpService service;
	
	@PostMapping("/add")
	public String addEmp(@RequestBody Employee emp) {
		service.save(emp);
		return "Successfully Added!";
	}
	
	@GetMapping("/get")
	public List<Employee> getEmp() {
		return service.get();
	}
	
	@PutMapping("/update")
	public String update(@RequestBody Employee emp) {
		if (emp.getId() == null) {
			return "Error: Employee ID cannot be null for update.";
		}
		service.update(emp);
		return "Employee updated successfully!";
	}
	
	
	@DeleteMapping("/delete/{id}")
	public String delete(@PathVariable int id) {
		return service.delete(id);
	}
	
}
