import React, { useState } from 'react';
import EmployeeCard from './EmployeeCard';

const EmployeeList = () => {
  // Sample employees data
  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: "John Smith",
      role: "Software Engineer",
      department: "Engineering",
      isActive: true
    },
    {
      id: 2,
      name: "Sarah Johnson",
      role: "HR Manager",
      department: "HR",
      isActive: true
    },
    {
      id: 3,
      name: "Mike Chen",
      role: "Product Manager",
      department: "Product",
      isActive: true
    },
    {
      id: 4,
      name: "Emily Davis",
      role: "UI/UX Designer",
      department: "Design",
      isActive: false
    },
    {
      id: 5,
      name: "Robert Brown",
      role: "Recruitment Specialist",
      department: "HR",
      isActive: true
    },
    {
      id: 6,
      name: "Lisa Wilson",
      role: "Senior Developer",
      department: "Engineering",
      isActive: true
    },
    {
      id: 7,
      name: "David Miller",
      role: "HR Assistant",
      department: "HR",
      isActive: true
    },
    {
      id: 8,
      name: "Jennifer Taylor",
      role: "Marketing Lead",
      department: "Marketing",
      isActive: false
    },
    {
      id: 9,
      name: "Kevin Martinez",
      role: "DevOps Engineer",
      department: "Engineering",
      isActive: true
    },
    {
      id: 10,
      name: "Amanda Clark",
      role: "Payroll Specialist",
      department: "HR",
      isActive: true
    },
    {
      id: 11,
      name: "James Anderson",
      role: "Team Lead",
      department: "Engineering",
      isActive: true
    },
    {
      id: 12,
      name: "Michelle Lee",
      role: "Talent Acquisition",
      department: "HR",
      isActive: false
    }
  ]);

  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Filter employees based on selection
  const filteredEmployees = employees.filter(employee => {
    const matchesSearch = employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.department.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filter === 'all') return matchesSearch;
    if (filter === 'active') return matchesSearch && employee.isActive;
    if (filter === 'inactive') return matchesSearch && !employee.isActive;
    if (filter === 'hr') return matchesSearch && employee.department === 'HR';
    return matchesSearch;
  });

  // Statistics
  const totalEmployees = employees.length;
  const activeEmployees = employees.filter(emp => emp.isActive).length;
  const hrEmployees = employees.filter(emp => emp.department === 'HR').length;

  return (
    <div style={{ padding: '20px', backgroundColor: '#f8fafc', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1 style={{ 
          color: '#1e293b', 
          fontSize: '2.5rem', 
          marginBottom: '10px' 
        }}>
          👥 Employee Directory
        </h1>
        <p style={{ color: '#64748b', fontSize: '1.1rem' }}>
          Company Staff Directory - HR Management System
        </p>
      </div>

      {/* Statistics */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '15px',
        marginBottom: '30px',
        maxWidth: '1000px',
        margin: '0 auto 30px'
      }}>
        <div style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '8px',
          textAlign: 'center',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#3b82f6' }}>
            {totalEmployees}
          </div>
          <div style={{ color: '#64748b' }}>Total Employees</div>
        </div>
        <div style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '8px',
          textAlign: 'center',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981' }}>
            {activeEmployees}
          </div>
          <div style={{ color: '#64748b' }}>Active Employees</div>
        </div>
        <div style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '8px',
          textAlign: 'center',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#f59e0b' }}>
            {hrEmployees}
          </div>
          <div style={{ color: '#64748b' }}>HR Team</div>
        </div>
      </div>

      {/* Search and Filter Controls */}
      <div style={{
        maxWidth: '1000px',
        margin: '0 auto 30px',
        display: 'flex',
        gap: '15px',
        flexWrap: 'wrap',
        justifyContent: 'center'
      }}>
        <input
          type="text"
          placeholder="Search by name or department..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: '10px 15px',
            border: '1px solid #d1d5db',
            borderRadius: '6px',
            fontSize: '16px',
            minWidth: '250px',
            flex: '1'
          }}
        />
        
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{
            padding: '10px 15px',
            border: '1px solid #d1d5db',
            borderRadius: '6px',
            fontSize: '16px',
            backgroundColor: 'white'
          }}
        >
          <option value="all">All Employees</option>
          <option value="active">Active Only</option>
          <option value="inactive">Inactive Only</option>
          <option value="hr">HR Department</option>
        </select>
      </div>

      {/* Employee Grid */}
      {filteredEmployees.length === 0 ? (
        <div style={{
          textAlign: 'center',
          color: '#64748b',
          fontSize: '1.2rem',
          marginTop: '50px'
        }}>
          No employees found matching your criteria.
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '20px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {filteredEmployees.map(employee => (
            <EmployeeCard
              key={employee.id}
              name={employee.name}
              role={employee.role}
              department={employee.department}
              isActive={employee.isActive}
            />
          ))}
        </div>
      )}

      {/* Department Legend */}
      <div style={{
        maxWidth: '1000px',
        margin: '40px auto 0',
        padding: '20px',
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h3 style={{ marginBottom: '15px', color: '#1e293b' }}>Department Legend</h3>
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '20px',
              height: '20px',
              backgroundColor: '#fef3c7',
              border: '2px solid #f59e0b',
              borderRadius: '4px'
            }}></div>
            <span>HR Department (Highlighted)</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '20px',
              height: '20px',
              backgroundColor: '#10b981',
              borderRadius: '10px'
            }}></div>
            <span>Active Employee</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '20px',
              height: '20px',
              backgroundColor: '#ef4444',
              borderRadius: '10px'
            }}></div>
            <span>Inactive Employee</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeList;