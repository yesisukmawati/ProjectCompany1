import React, { useState, useEffect } from 'react';
import { 
  BellIcon, 
  CalendarIcon, 
  ClockIcon, 
  UserGroupIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationCircleIcon
} from '@heroicons/react/24/outline';

const Dashboard = ({ user }) => {
  const [attendanceData, setAttendanceData] = useState([]);
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [calendarEvents, setCalendarEvents] = useState([]);
  const [pendingAttendance, setPendingAttendance] = useState([]);
  const [newEvent, setNewEvent] = useState({ title: '', description: '', date: '', time: '' });
  const [showEventForm, setShowEventForm] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Fetch attendance data
      const attendanceRes = await fetch('http://localhost:5000/api/attendance');
      const attendanceData = await attendanceRes.json();
      setAttendanceData(attendanceData);
      setPendingAttendance(attendanceData.filter(item => item.status === 'pending'));

      // Fetch leave requests
      const leaveRes = await fetch('http://localhost:5000/api/leave-requests');
      const leaveData = await leaveRes.json();
      setLeaveRequests(leaveData);

      // Fetch calendar events
      const calendarRes = await fetch('http://localhost:5000/api/calendar-events');
      const calendarData = await calendarRes.json();
      setCalendarEvents(calendarData);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleLeaveApproval = async (id, status) => {
    try {
      const response = await fetch(`http://localhost:5000/api/leave-requests/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });

      if (response.ok) {
        fetchData();
      }
    } catch (error) {
      console.error('Error updating leave request:', error);
    }
  };

  const handleAttendanceApproval = async (id, status) => {
    try {
      const response = await fetch(`http://localhost:5000/api/attendance/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });

      if (response.ok) {
        fetchData();
      }
    } catch (error) {
      console.error('Error updating attendance:', error);
    }
  };

  const handleAddEvent = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/calendar-events', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newEvent),
      });

      if (response.ok) {
        setNewEvent({ title: '', description: '', date: '', time: '' });
        setShowEventForm(false);
        fetchData();
      }
    } catch (error) {
      console.error('Error adding event:', error);
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Selamat Pagi';
    if (hour < 17) return 'Selamat Siang';
    return 'Selamat Malam';
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header Section */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <img
              src={user?.avatar || "/placeholder.svg?height=60&width=60"}
              alt="Profile"
              className="w-16 h-16 rounded-full"
            />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {getGreeting()}, {user?.name || 'Admin'}!
              </h1>
              <p className="text-gray-600">Selamat datang di dashboard admin</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <BellIcon className="h-6 w-6 text-gray-600" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                {leaveRequests.filter(req => req.status === 'pending').length + pendingAttendance.length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <UserGroupIcon className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Karyawan</p>
              <p className="text-2xl font-bold text-gray-900">{attendanceData.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <ClockIcon className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Hadir Hari Ini</p>
              <p className="text-2xl font-bold text-gray-900">
                {attendanceData.filter(item => item.status === 'present').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <ExclamationCircleIcon className="h-8 w-8 text-yellow-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending Approval</p>
              <p className="text-2xl font-bold text-gray-900">{pendingAttendance.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <CalendarIcon className="h-8 w-8 text-purple-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pengajuan Cuti</p>
              <p className="text-2xl font-bold text-gray-900">
                {leaveRequests.filter(req => req.status === 'pending').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Overview */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Absensi Karyawan Hari Ini</h3>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {attendanceData.slice(0, 5).map((item) => (
              <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <img
                    src={item.employees?.avatar || "/placeholder.svg?height=32&width=32"}
                    alt={item.employees?.name}
                    className="w-8 h-8 rounded-full"
                  />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{item.employees?.name}</p>
                    <p className="text-xs text-gray-500">{item.employees?.position}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    item.status === 'present' ? 'bg-green-100 text-green-800' :
                    item.status === 'late' ? 'bg-yellow-100 text-yellow-800' :
                    item.status === 'absent' ? 'bg-red-100 text-red-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {item.status}
                  </span>
                  <span className="text-xs text-gray-500">{item.check_in_time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Leave Requests */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Pengajuan Cuti</h3>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {leaveRequests.filter(req => req.status === 'pending').map((request) => (
              <div key={request.id} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <img
                      src={request.employees?.avatar || "/placeholder.svg?height=32&width=32"}
                      alt={request.employees?.name}
                      className="w-8 h-8 rounded-full"
                    />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{request.employees?.name}</p>
                      <p className="text-xs text-gray-500">{request.leave_type}</p>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-gray-600 mb-2">{request.reason}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">
                    {request.start_date} - {request.end_date}
                  </span>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleLeaveApproval(request.id, 'approved')}
                      className="p-1 text-green-600 hover:bg-green-100 rounded"
                    >
                      <CheckCircleIcon className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleLeaveApproval(request.id, 'rejected')}
                      className="p-1 text-red-600 hover:bg-red-100 rounded"
                    >
                      <XCircleIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Calendar Events */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Agenda Calendar</h3>
            <button
              onClick={() => setShowEventForm(!showEventForm)}
              className="px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700"
            >
              Tambah Agenda
            </button>
          </div>

          {showEventForm && (
            <form onSubmit={handleAddEvent} className="mb-4 p-4 bg-gray-50 rounded-lg">
              <div className="grid grid-cols-2 gap-4 mb-3">
                <input
                  type="text"
                  placeholder="Judul Agenda"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
                  className="px-3 py-2 border border-gray-300 rounded-md text-sm"
                  required
                />
                <input
                  type="date"
                  value={newEvent.date}
                  onChange={(e) => setNewEvent({...newEvent, date: e.target.value})}
                  className="px-3 py-2 border border-gray-300 rounded-md text-sm"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4 mb-3">
                <input
                  type="time"
                  value={newEvent.time}
                  onChange={(e) => setNewEvent({...newEvent, time: e.target.value})}
                  className="px-3 py-2 border border-gray-300 rounded-md text-sm"
                  required
                />
                <input
                  type="text"
                  placeholder="Deskripsi"
                  value={newEvent.description}
                  onChange={(e) => setNewEvent({...newEvent, description: e.target.value})}
                  className="px-3 py-2 border border-gray-300 rounded-md text-sm"
                />
              </div>
              <div className="flex space-x-2">
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-600 text-white text-sm rounded-md hover:bg-green-700"
                >
                  Simpan
                </button>
                <button
                  type="button"
                  onClick={() => setShowEventForm(false)}
                  className="px-4 py-2 bg-gray-600 text-white text-sm rounded-md hover:bg-gray-700"
                >
                  Batal
                </button>
              </div>
            </form>
          )}

          <div className="space-y-3 max-h-64 overflow-y-auto">
            {calendarEvents.map((event) => (
              <div key={event.id} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{event.title}</p>
                    <p className="text-xs text-gray-500">{event.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-600">{event.date}</p>
                    <p className="text-xs text-gray-500">{event.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Attendance */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Pending Attendance</h3>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {pendingAttendance.map((item) => (
              <div key={item.id} className="p-3 bg-yellow-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <img
                      src={item.employees?.avatar || "/placeholder.svg?height=32&width=32"}
                      alt={item.employees?.name}
                      className="w-8 h-8 rounded-full"
                    />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{item.employees?.name}</p>
                      <p className="text-xs text-gray-500">{item.employees?.position}</p>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-gray-600 mb-2">Alasan: {item.reason || 'Terlambat masuk'}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">
                    {item.date} - {item.check_in_time}
                  </span>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleAttendanceApproval(item.id, 'approved')}
                      className="p-1 text-green-600 hover:bg-green-100 rounded"
                    >
                      <CheckCircleIcon className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleAttendanceApproval(item.id, 'rejected')}
                      className="p-1 text-red-600 hover:bg-red-100 rounded"
                    >
                      <XCircleIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
