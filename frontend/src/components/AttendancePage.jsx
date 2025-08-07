import React, { useState, useEffect } from 'react';
import { 
  ClockIcon, 
  CheckCircleIcon, 
  XCircleIcon,
  ExclamationCircleIcon,
  UserGroupIcon,
  CalendarIcon
} from '@heroicons/react/outline';

const AttendancePage = () => {
  const [attendanceData, setAttendanceData] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [filter, setFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('2024-01-15');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [attendanceRes, employeesRes] = await Promise.all([
        fetch('http://localhost:5000/api/attendance'),
        fetch('http://localhost:5000/api/employees')
      ]);
      
      const attendanceData = await attendanceRes.json();
      const employeesData = await employeesRes.json();
      
      setAttendanceData(attendanceData);
      setEmployees(employeesData);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, status) => {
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

  const filteredAttendance = attendanceData.filter(item => {
    const matchesStatus = filter === 'all' || item.status === filter;
    const matchesDate = item.date === dateFilter;
    return matchesStatus && matchesDate;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'present':
        return 'bg-green-100 text-green-800';
      case 'late':
        return 'bg-yellow-100 text-yellow-800';
      case 'absent':
        return 'bg-red-100 text-red-800';
      case 'pending':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'present':
        return <CheckCircleIcon className="h-5 w-5 text-green-600" />;
      case 'late':
        return <ExclamationCircleIcon className="h-5 w-5 text-yellow-600" />;
      case 'absent':
        return <XCircleIcon className="h-5 w-5 text-red-600" />;
      case 'pending':
        return <ClockIcon className="h-5 w-5 text-blue-600" />;
      default:
        return <ClockIcon className="h-5 w-5 text-gray-600" />;
    }
  };

  const todayStats = {
    total: employees.length,
    present: attendanceData.filter(item => item.date === dateFilter && item.status === 'present').length,
    late: attendanceData.filter(item => item.date === dateFilter && item.status === 'late').length,
    absent: attendanceData.filter(item => item.date === dateFilter && item.status === 'absent').length,
    pending: attendanceData.filter(item => item.date === dateFilter && item.status === 'pending').length
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-24 bg-gray-200 rounded"></div>
            ))}
          </div>
          <div className="h-96 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Manajemen Absensi</h1>
        <p className="text-gray-600">Kelola absensi karyawan dan approval kehadiran</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <UserGroupIcon className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Karyawan</p>
              <p className="text-2xl font-bold text-gray-900">{todayStats.total}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <CheckCircleIcon className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Hadir</p>
              <p className="text-2xl font-bold text-gray-900">{todayStats.present}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <ExclamationCircleIcon className="h-8 w-8 text-yellow-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Terlambat</p>
              <p className="text-2xl font-bold text-gray-900">{todayStats.late}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <XCircleIcon className="h-8 w-8 text-red-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Tidak Hadir</p>
              <p className="text-2xl font-bold text-gray-900">{todayStats.absent}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <ClockIcon className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-gray-900">{todayStats.pending}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tanggal
              </label>
              <input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-md text-sm font-medium ${
                filter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Semua ({filteredAttendance.length})
            </button>
            <button
              onClick={() => setFilter('present')}
              className={`px-4 py-2 rounded-md text-sm font-medium ${
                filter === 'present'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Hadir ({attendanceData.filter(item => item.date === dateFilter && item.status === 'present').length})
            </button>
            <button
              onClick={() => setFilter('late')}
              className={`px-4 py-2 rounded-md text-sm font-medium ${
                filter === 'late'
                  ? 'bg-yellow-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Terlambat ({attendanceData.filter(item => item.date === dateFilter && item.status === 'late').length})
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-4 py-2 rounded-md text-sm font-medium ${
                filter === 'pending'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Pending ({attendanceData.filter(item => item.date === dateFilter && item.status === 'pending').length})
            </button>
            <button
              onClick={() => setFilter('absent')}
              className={`px-4 py-2 rounded-md text-sm font-medium ${
                filter === 'absent'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Tidak Hadir ({attendanceData.filter(item => item.date === dateFilter && item.status === 'absent').length})
            </button>
          </div>
        </div>
      </div>

      {/* Attendance List */}
      <div className="bg-white rounded-lg shadow-md">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            Daftar Absensi - {dateFilter}
          </h2>
        </div>
        
        <div className="divide-y divide-gray-200">
          {filteredAttendance.length === 0 ? (
            <div className="p-6 text-center text-gray-500">
              Tidak ada data absensi untuk filter yang dipilih
            </div>
          ) : (
            filteredAttendance.map((item) => (
              <div key={item.id} className="p-6 hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <img
                      src={item.employees?.avatar || "/placeholder.svg?height=48&width=48"}
                      alt={item.employees?.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div>
                      <h3 className="text-lg font-medium text-gray-900">
                        {item.employees?.name}
                      </h3>
                      <p className="text-sm text-gray-600">{item.employees?.position}</p>
                      <p className="text-xs text-gray-500">{item.employees?.department}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-6">
                    <div className="text-center">
                      <p className="text-sm font-medium text-gray-700">Masuk</p>
                      <p className="text-sm text-gray-600">
                        {item.check_in_time || '-'}
                      </p>
                    </div>
                    
                    <div className="text-center">
                      <p className="text-sm font-medium text-gray-700">Keluar</p>
                      <p className="text-sm text-gray-600">
                        {item.check_out_time || '-'}
                      </p>
                    </div>
                    
                    <div className="text-center">
                      <p className="text-sm font-medium text-gray-700">Status</p>
                      <div className="flex items-center justify-center space-x-1">
                        {getStatusIcon(item.status)}
                        <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(item.status)}`}>
                          {item.status}
                        </span>
                      </div>
                    </div>
                    
                    {item.reason && (
                      <div className="text-center max-w-32">
                        <p className="text-sm font-medium text-gray-700">Keterangan</p>
                        <p className="text-xs text-gray-600 truncate" title={item.reason}>
                          {item.reason}
                        </p>
                      </div>
                    )}
                    
                    {item.status === 'pending' && (
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleStatusUpdate(item.id, 'present')}
                          className="flex items-center px-3 py-2 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 transition-colors"
                        >
                          <CheckCircleIcon className="h-4 w-4 mr-1" />
                          Setujui
                        </button>
                        <button
                          onClick={() => handleStatusUpdate(item.id, 'late')}
                          className="flex items-center px-3 py-2 bg-yellow-600 text-white text-sm rounded-md hover:bg-yellow-700 transition-colors"
                        >
                          <ExclamationCircleIcon className="h-4 w-4 mr-1" />
                          Terlambat
                        </button>
                        <button
                          onClick={() => handleStatusUpdate(item.id, 'absent')}
                          className="flex items-center px-3 py-2 bg-red-600 text-white text-sm rounded-md hover:bg-red-700 transition-colors"
                        >
                          <XCircleIcon className="h-4 w-4 mr-1" />
                          Tolak
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AttendancePage;
