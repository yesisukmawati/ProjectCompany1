const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Dummy Data
let employees = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john.doe@company.com',
    position: 'Software Engineer',
    department: 'IT',
    phone: '+62812345678',
    avatar: '/placeholder.svg?height=48&width=48',
    hire_date: '2023-01-15'
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane.smith@company.com',
    position: 'HR Manager',
    department: 'Human Resources',
    phone: '+62812345679',
    avatar: '/placeholder.svg?height=48&width=48',
    hire_date: '2022-03-20'
  },
  {
    id: 3,
    name: 'Bob Johnson',
    email: 'bob.johnson@company.com',
    position: 'Marketing Specialist',
    department: 'Marketing',
    phone: '+62812345680',
    avatar: '/placeholder.svg?height=48&width=48',
    hire_date: '2023-06-10'
  },
  {
    id: 4,
    name: 'Alice Brown',
    email: 'alice.brown@company.com',
    position: 'Accountant',
    department: 'Finance',
    phone: '+62812345681',
    avatar: '/placeholder.svg?height=48&width=48',
    hire_date: '2022-11-05'
  },
  {
    id: 5,
    name: 'Charlie Wilson',
    email: 'charlie.wilson@company.com',
    position: 'Sales Representative',
    department: 'Sales',
    phone: '+62812345682',
    avatar: '/placeholder.svg?height=48&width=48',
    hire_date: '2023-02-28'
  }
];

let attendance = [
  {
    id: 1,
    employee_id: 1,
    date: '2024-01-15',
    check_in_time: '08:00',
    check_out_time: '17:00',
    status: 'present',
    reason: null,
    employees: employees[0]
  },
  {
    id: 2,
    employee_id: 2,
    date: '2024-01-15',
    check_in_time: '08:15',
    check_out_time: '17:15',
    status: 'late',
    reason: 'Traffic jam',
    employees: employees[1]
  },
  {
    id: 3,
    employee_id: 3,
    date: '2024-01-15',
    check_in_time: '08:00',
    check_out_time: '17:00',
    status: 'present',
    reason: null,
    employees: employees[2]
  },
  {
    id: 4,
    employee_id: 4,
    date: '2024-01-15',
    check_in_time: null,
    check_out_time: null,
    status: 'absent',
    reason: 'Sick',
    employees: employees[3]
  },
  {
    id: 5,
    employee_id: 5,
    date: '2024-01-15',
    check_in_time: '08:30',
    check_out_time: null,
    status: 'pending',
    reason: 'Late arrival - family emergency',
    employees: employees[4]
  },
  {
    id: 6,
    employee_id: 1,
    date: '2024-01-16',
    check_in_time: '08:45',
    check_out_time: null,
    status: 'pending',
    reason: 'Transportation issue',
    employees: employees[0]
  }
];

let leaveRequests = [
  {
    id: 1,
    employee_id: 1,
    leave_type: 'Annual Leave',
    start_date: '2024-02-01',
    end_date: '2024-02-03',
    reason: 'Family vacation',
    status: 'pending',
    created_at: '2024-01-10T10:00:00Z',
    employees: employees[0]
  },
  {
    id: 2,
    employee_id: 2,
    leave_type: 'Sick Leave',
    start_date: '2024-01-20',
    end_date: '2024-01-22',
    reason: 'Flu symptoms',
    status: 'approved',
    created_at: '2024-01-08T14:30:00Z',
    employees: employees[1]
  },
  {
    id: 3,
    employee_id: 3,
    leave_type: 'Personal Leave',
    start_date: '2024-02-15',
    end_date: '2024-02-15',
    reason: 'Personal matters',
    status: 'pending',
    created_at: '2024-01-12T09:15:00Z',
    employees: employees[2]
  },
  {
    id: 4,
    employee_id: 4,
    leave_type: 'Annual Leave',
    start_date: '2024-03-01',
    end_date: '2024-03-05',
    reason: 'Wedding ceremony',
    status: 'pending',
    created_at: '2024-01-05T16:45:00Z',
    employees: employees[3]
  },
  {
    id: 5,
    employee_id: 5,
    leave_type: 'Sick Leave',
    start_date: '2024-01-18',
    end_date: '2024-01-19',
    reason: 'Medical checkup',
    status: 'rejected',
    created_at: '2024-01-03T11:20:00Z',
    employees: employees[4]
  }
];

let calendarEvents = [
  {
    id: 1,
    title: 'Team Meeting',
    description: 'Weekly team sync meeting',
    date: '2024-01-22',
    time: '09:00',
    created_at: '2024-01-15T08:00:00Z'
  },
  {
    id: 2,
    title: 'Project Deadline',
    description: 'Q1 project submission deadline',
    date: '2024-01-31',
    time: '17:00',
    created_at: '2024-01-10T10:00:00Z'
  },
  {
    id: 3,
    title: 'Training Session',
    description: 'New employee orientation',
    date: '2024-01-25',
    time: '14:00',
    created_at: '2024-01-12T12:00:00Z'
  },
  {
    id: 4,
    title: 'Client Presentation',
    description: 'Quarterly business review with client',
    date: '2024-01-29',
    time: '10:00',
    created_at: '2024-01-14T15:30:00Z'
  }
];

// Routes
app.get('/api/employees', (req, res) => {
  res.json(employees);
});

app.get('/api/attendance', (req, res) => {
  res.json(attendance);
});

app.get('/api/leave-requests', (req, res) => {
  res.json(leaveRequests);
});

app.put('/api/leave-requests/:id', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  
  const requestIndex = leaveRequests.findIndex(req => req.id === parseInt(id));
  if (requestIndex !== -1) {
    leaveRequests[requestIndex].status = status;
    leaveRequests[requestIndex].updated_at = new Date().toISOString();
    res.json(leaveRequests[requestIndex]);
  } else {
    res.status(404).json({ error: 'Leave request not found' });
  }
});

app.get('/api/calendar-events', (req, res) => {
  res.json(calendarEvents);
});

app.post('/api/calendar-events', (req, res) => {
  const { title, description, date, time } = req.body;
  const newEvent = {
    id: calendarEvents.length + 1,
    title,
    description,
    date,
    time,
    created_at: new Date().toISOString()
  };
  
  calendarEvents.push(newEvent);
  res.json(newEvent);
});

app.put('/api/attendance/:id', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  
  const attendanceIndex = attendance.findIndex(att => att.id === parseInt(id));
  if (attendanceIndex !== -1) {
    attendance[attendanceIndex].status = status;
    attendance[attendanceIndex].updated_at = new Date().toISOString();
    res.json(attendance[attendanceIndex]);
  } else {
    res.status(404).json({ error: 'Attendance record not found' });
  }
});

app.post('/api/employees', (req, res) => {
  const { name, email, position, department, phone } = req.body;
  const newEmployee = {
    id: employees.length + 1,
    name,
    email,
    position,
    department,
    phone,
    avatar: '/placeholder.svg?height=48&width=48',
    hire_date: new Date().toISOString().split('T')[0],
    created_at: new Date().toISOString()
  };
  
  employees.push(newEmployee);
  res.json(newEmployee);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
