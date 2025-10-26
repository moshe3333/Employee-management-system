package com.example.Employee.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.Employee.Emp.Employee;

public interface EmpRep extends JpaRepository<Employee, Integer> {

}

