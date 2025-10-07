import React from 'react';
import PropTypes from 'prop-types';

const EmployeeCard = ({ 
  name, 
  role = "Employee", 
  department, 
  isActive 
}) => {
  // Conditional styling for HR department
  const cardStyle = {
    backgroundColor: department === "HR" ? '#fef3c7' : 'white',
    border: department === "HR" ? '2px solid #f59e0b' : '1px solid #e5e7eb',
    borderRadius: '8px',
    padding: '16px',
    margin: '8px',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.3s ease'
  };

  return (
    <div style={cardStyle}>
      {/* Employee Name */}
      <div style={{
        fontWeight: 'bold',
        fontSize: '18px',
        color: '#1f2937',
        marginBottom: '8px'
      }}>
        {name}
      </div>

      {/* Employee Role */}
      <div style={{
        fontStyle: 'italic',
        color: '#6b7280',
        marginBottom: '8px'
      }}>
        {role}
      </div>

      {/* Department */}
      <span style={{
        display: 'inline-block',
        backgroundColor: '#e5e7eb',
        padding: '4px 8px',
        borderRadius: '4px',
        fontSize: '14px',
        color: '#374151',
        marginBottom: '12px'
      }}>
        {department}
      </span>

      {/* Active/Inactive Status */}
      <div style={{ marginTop: '12px' }}>
        {isActive ? (
          <span style={{
            backgroundColor: '#10b981',
            color: 'white',
            padding: '4px 12px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: 'bold'
          }}>
            ✅ Active
          </span>
        ) : (
          <span style={{
            backgroundColor: '#ef4444',
            color: 'white',
            padding: '4px 12px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: 'bold'
          }}>
            ❌ Inactive
          </span>
        )}
      </div>

      {/* Additional Info for HR Department */}
      {department === "HR" && (
        <div style={{
          marginTop: '12px',
          padding: '8px',
          backgroundColor: '#fef3c7',
          borderRadius: '4px',
          fontSize: '12px',
          color: '#92400e'
        }}>
          🏢 HR Team Member
        </div>
      )}
    </div>
  );
};

// PropTypes for type checking
EmployeeCard.propTypes = {
  name: PropTypes.string.isRequired,
  role: PropTypes.string,
  department: PropTypes.string.isRequired,
  isActive: PropTypes.bool.isRequired
};

// Default props
EmployeeCard.defaultProps = {
  role: "Employee"
};

export default EmployeeCard;