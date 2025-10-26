package com.example.Employee.Emp;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "employees") // Make sure this matches your table name
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // This is the crucial line!
    private Integer id;

    private String name;
    private String role;
    private double salary; // Using double or BigDecimal is fine for salary

    // Getters and Setters...

    public Integer getId() {
        return id;
    }
    public void setId(Integer id) {
        this.id = id;
    }
    public String getName() {
        return name;
    }
    public void setName(String name) {
        this.name = name;
    }
    public String getRole() {
        return role;
    }
    public void setRole(String role) {
        this.role = role;
    }
    public double getSalary() {
        return salary;
    }
    public void setSalary(double salary) {
        this.salary = salary;
    }
}