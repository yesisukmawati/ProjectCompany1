-- Insert dummy employees
INSERT INTO employees (name, email, position, department, phone, avatar, hire_date) VALUES
('John Doe', 'john.doe@company.com', 'Software Engineer', 'IT', '+62812345678', '/placeholder.svg?height=48&width=48', '2023-01-15'),
('Jane Smith', 'jane.smith@company.com', 'HR Manager', 'Human Resources', '+62812345679', '/placeholder.svg?height=48&width=48', '2022-03-20'),
('Bob Johnson', 'bob.johnson@company.com', 'Marketing Specialist', 'Marketing', '+62812345680', '/placeholder.svg?height=48&width=48', '2023-06-10'),
('Alice Brown', 'alice.brown@company.com', 'Accountant', 'Finance', '+62812345681', '/placeholder.svg?height=48&width=48', '2022-11-05'),
('Charlie Wilson', 'charlie.wilson@company.com', 'Sales Representative', 'Sales', '+62812345682', '/placeholder.svg?height=48&width=48', '2023-02-28'),
('Diana Davis', 'diana.davis@company.com', 'Project Manager', 'IT', '+62812345683', '/placeholder.svg?height=48&width=48', '2022-08-15'),
('Eva Martinez', 'eva.martinez@company.com', 'Designer', 'Creative', '+62812345684', '/placeholder.svg?height=48&width=48', '2023-04-12'),
('Frank Garcia', 'frank.garcia@company.com', 'Developer', 'IT', '+62812345685', '/placeholder.svg?height=48&width=48', '2023-01-30');

-- Insert dummy attendance records
INSERT INTO attendance (employee_id, date, check_in_time, check_out_time, status, reason) VALUES
(1, '2024-01-15', '08:00:00', '17:00:00', 'present', NULL),
(2, '2024-01-15', '08:15:00', '17:15:00', 'late', 'Traffic jam'),
(3, '2024-01-15', '08:00:00', '17:00:00', 'present', NULL),
(4, '2024-01-15', NULL, NULL, 'absent', 'Sick'),
(5, '2024-01-15', '08:30:00', NULL, 'pending', 'Late arrival - family emergency'),
(6, '2024-01-15', '08:00:00', '17:00:00', 'present', NULL),
(7, '2024-01-15', '08:45:00', NULL, 'pending', 'Transportation issue'),
(8, '2024-01-15', '08:00:00', '17:00:00', 'present', NULL),
(1, '2024-01-16', '08:00:00', '17:00:00', 'present', NULL),
(2, '2024-01-16', '08:00:00', '17:00:00', 'present', NULL),
(3, '2024-01-16', '08:20:00', '17:20:00', 'late', 'Overslept'),
(4, '2024-01-16', '08:00:00', '17:00:00', 'present', NULL),
(5, '2024-01-16', '08:00:00', '17:00:00', 'present', NULL);

-- Insert dummy leave requests
INSERT INTO leave_requests (employee_id, leave_type, start_date, end_date, reason, status) VALUES
(1, 'Annual Leave', '2024-02-01', '2024-02-03', 'Family vacation', 'pending'),
(2, 'Sick Leave', '2024-01-20', '2024-01-22', 'Flu symptoms', 'approved'),
(3, 'Personal Leave', '2024-02-15', '2024-02-15', 'Personal matters', 'pending'),
(4, 'Annual Leave', '2024-03-01', '2024-03-05', 'Wedding ceremony', 'pending'),
(5, 'Sick Leave', '2024-01-18', '2024-01-19', 'Medical checkup', 'approved'),
(6, 'Annual Leave', '2024-02-20', '2024-02-22', 'Short vacation', 'rejected'),
(7, 'Personal Leave', '2024-01-25', '2024-01-25', 'Family event', 'pending'),
(8, 'Annual Leave', '2024-04-01', '2024-04-07', 'Holiday trip', 'pending');

-- Insert dummy calendar events
INSERT INTO calendar_events (title, description, date, time, created_by) VALUES
('Team Meeting', 'Weekly team sync meeting', '2024-01-22', '09:00:00', 1),
('Project Deadline', 'Q1 project submission deadline', '2024-01-31', '17:00:00', 6),
('Training Session', 'New employee orientation', '2024-01-25', '14:00:00', 2),
('Client Presentation', 'Quarterly business review with client', '2024-01-29', '10:00:00', 3),
('Company Event', 'Monthly company gathering', '2024-02-05', '18:00:00', 2),
('Performance Review', 'Q4 performance evaluation', '2024-01-26', '15:00:00', 2),
('System Maintenance', 'Scheduled server maintenance', '2024-01-28', '02:00:00', 1),
('Board Meeting', 'Monthly board meeting', '2024-02-01', '11:00:00', 6);
