import { useState, useEffect } from 'react';

import {
  LayoutDashboard,
  Users,
  CalendarDays,
  Scissors,
  UserRound,
  CreditCard,
  Settings,
  Bell,
  Search,
  Menu,
  Plus,
  Clock,
  IndianRupee,
  TrendingUp,
  CheckCircle,
  MoreHorizontal,
  Edit,
  Trash2,
  Save,
  X
} from 'lucide-react';

import './App.css';
import api from './services/api';

function App() {
  // LOGIN STATES
  const [loggedInUser, setLoggedInUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('salonUser')) || null;
    } catch {
      return null;
    }
  });

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  const [activePage, setActivePage] = useState('Dashboard');
  const [menuOpen, setMenuOpen] = useState(false);

  // LOGIN HANDLER
  const handleLogin = async e => {
    e.preventDefault();

    setLoginError('');
    setLoginLoading(true);

    try {
      const response = await api.post('/auth/login', {
        email: loginEmail.trim(),
        password: loginPassword
      });

      const user = response.data;

      localStorage.setItem('salonUser', JSON.stringify(user));

      setLoggedInUser(user);
      setLoginPassword('');
      setActivePage('Dashboard');
    } catch (err) {
      console.error('Login Error:', err);

      setLoginError(
        err.response?.data?.message ||
        'Invalid email or password. Please try again.'
      );
    } finally {
      setLoginLoading(false);
    }
  };

  // LOGOUT HANDLER
  const handleLogout = () => {
    localStorage.removeItem('salonUser');

    setLoggedInUser(null);
    setLoginEmail('');
    setLoginPassword('');
    setLoginError('');
    setActivePage('Dashboard');
  };

  // CUSTOMER STATES
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [editingCustomerId, setEditingCustomerId] = useState(null);

  // SERVICE STATES
  const [services, setServices] = useState([]);
  const [serviceLoading, setServiceLoading] = useState(false);
  const [serviceError, setServiceError] = useState('');

  const [serviceName, setServiceName] = useState('');
  const [serviceDescription, setServiceDescription] = useState('');
  const [servicePrice, setServicePrice] = useState('');
  const [serviceDuration, setServiceDuration] = useState('');
  const [editingServiceId, setEditingServiceId] = useState(null);

  // STAFF STATES
  const [staff, setStaff] = useState([]);
  const [staffLoading, setStaffLoading] = useState(false);
  const [staffError, setStaffError] = useState('');

  const [staffName, setStaffName] = useState('');
  const [staffRole, setStaffRole] = useState('');
  const [staffPhone, setStaffPhone] = useState('');
  const [staffEmail, setStaffEmail] = useState('');
  const [staffExperience, setStaffExperience] = useState('');
  const [staffStatus, setStaffStatus] = useState('Active');
  const [editingStaffId, setEditingStaffId] = useState(null);

  // APPOINTMENT STATES
  const [appointmentRecords, setAppointmentRecords] = useState([]);
  const [appointmentLoading, setAppointmentLoading] = useState(false);
  const [appointmentError, setAppointmentError] = useState('');

  const [appointmentCustomers, setAppointmentCustomers] = useState([]);
  const [appointmentServices, setAppointmentServices] = useState([]);
  const [appointmentStaff, setAppointmentStaff] = useState([]);

  const [appointmentCustomerId, setAppointmentCustomerId] = useState('');
  const [appointmentServiceId, setAppointmentServiceId] = useState('');
  const [appointmentStaffId, setAppointmentStaffId] = useState('');
  const [appointmentDate, setAppointmentDate] = useState('');
  const [appointmentTime, setAppointmentTime] = useState('');
  const [appointmentStatus, setAppointmentStatus] = useState('Pending');
  const [appointmentNotes, setAppointmentNotes] = useState('');
  const [editingAppointmentId, setEditingAppointmentId] = useState(null);

  // PAYMENT STATES
  const [payments, setPayments] = useState([]);
  const [paymentAppointments, setPaymentAppointments] = useState([]);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [paymentError, setPaymentError] = useState('');

  const [paymentAppointmentId, setPaymentAppointmentId] = useState('');
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [paymentStatus, setPaymentStatus] = useState('Paid');
  const [paymentDate, setPaymentDate] = useState('');
  const [editingPaymentId, setEditingPaymentId] = useState(null);

  // DASHBOARD STATES
  const [dashboardData, setDashboardData] = useState({
    customers: [],
    appointments: [],
    staff: [],
    payments: []
  });

  const [dashboardLoading, setDashboardLoading] = useState(false);
  const [dashboardError, setDashboardError] = useState('');

  // BACKEND CONNECTION
  useEffect(() => {
    if (loggedInUser) {
      api.get('/test')
        .then(response => console.log('Backend Response:', response.data))
        .catch(err => console.error('Backend Connection Error:', err));
    }
  }, [loggedInUser]);

  // DASHBOARD DATA
  const fetchDashboardData = async () => {
    try {
      setDashboardLoading(true);
      setDashboardError('');

      const [
        customerResponse,
        appointmentResponse,
        staffResponse,
        paymentResponse
      ] = await Promise.all([
        api.get('/customers'),
        api.get('/appointments'),
        api.get('/staff'),
        api.get('/payments')
      ]);

      setDashboardData({
        customers: customerResponse.data,
        appointments: appointmentResponse.data,
        staff: staffResponse.data,
        payments: paymentResponse.data
      });
    } catch (err) {
      console.error('Dashboard Error:', err);
      setDashboardError(
        'Unable to load dashboard data. Please check your backend.'
      );
    } finally {
      setDashboardLoading(false);
    }
  };

  useEffect(() => {
    if (loggedInUser && activePage === 'Dashboard') {
      fetchDashboardData();
    }
  }, [activePage, loggedInUser]);

  // CUSTOMER CRUD
  const fetchCustomers = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await api.get('/customers');
      setCustomers(response.data);
    } catch (err) {
      console.error(err);
      setError('Unable to load customers. Please check your backend.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (loggedInUser && activePage === 'Customers') fetchCustomers();
  }, [activePage, loggedInUser]);

  const clearForm = () => {
    setCustomerName('');
    setCustomerPhone('');
    setCustomerEmail('');
    setCustomerAddress('');
    setEditingCustomerId(null);
  };

  const handleCustomerSubmit = async e => {
    e.preventDefault();

    const data = {
      name: customerName.trim(),
      phone: customerPhone.trim(),
      email: customerEmail.trim(),
      address: customerAddress.trim()
    };

    try {
      if (editingCustomerId !== null) {
        await api.put(`/customers/${editingCustomerId}`, data);
        alert('Customer updated successfully!');
      } else {
        await api.post('/customers', data);
        alert('Customer added successfully!');
      }

      clearForm();
      fetchCustomers();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Unable to save customer.');
    }
  };

  const handleEditCustomer = customer => {
    setEditingCustomerId(customer.id);
    setCustomerName(customer.name);
    setCustomerPhone(customer.phone);
    setCustomerEmail(customer.email || '');
    setCustomerAddress(customer.address || '');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteCustomer = async id => {
    if (!window.confirm('Are you sure you want to delete this customer?')) return;

    try {
      await api.delete(`/customers/${id}`);
      alert('Customer deleted successfully!');
      fetchCustomers();
    } catch (err) {
      console.error(err);
      alert('Unable to delete customer. Check whether appointments use this customer.');
    }
  };

  // SERVICE CRUD
  const fetchServices = async () => {
    try {
      setServiceLoading(true);
      setServiceError('');

      const response = await api.get('/services');
      setServices(response.data);
    } catch (err) {
      console.error(err);
      setServiceError('Unable to load services. Please check your backend.');
    } finally {
      setServiceLoading(false);
    }
  };

  useEffect(() => {
    if (loggedInUser && activePage === 'Services') fetchServices();
  }, [activePage, loggedInUser]);

  const clearServiceForm = () => {
    setServiceName('');
    setServiceDescription('');
    setServicePrice('');
    setServiceDuration('');
    setEditingServiceId(null);
  };

  const handleServiceSubmit = async e => {
    e.preventDefault();

    const data = {
      name: serviceName.trim(),
      description: serviceDescription.trim(),
      price: Number(servicePrice),
      duration: Number(serviceDuration)
    };

    try {
      if (editingServiceId !== null) {
        await api.put(`/services/${editingServiceId}`, data);
        alert('Service updated successfully!');
      } else {
        await api.post('/services', data);
        alert('Service added successfully!');
      }

      clearServiceForm();
      fetchServices();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Unable to save service.');
    }
  };

  const handleEditService = service => {
    setEditingServiceId(service.id);
    setServiceName(service.name);
    setServiceDescription(service.description || '');
    setServicePrice(service.price);
    setServiceDuration(service.duration);

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteService = async id => {
    if (!window.confirm('Are you sure you want to delete this service?')) return;

    try {
      await api.delete(`/services/${id}`);
      alert('Service deleted successfully!');
      fetchServices();
    } catch (err) {
      console.error(err);
      alert('Unable to delete service. Check whether appointments use this service.');
    }
  };

  // STAFF CRUD
  const fetchStaff = async () => {
    try {
      setStaffLoading(true);
      setStaffError('');

      const response = await api.get('/staff');
      setStaff(response.data);
    } catch (err) {
      console.error(err);
      setStaffError('Unable to load staff. Please check your backend.');
    } finally {
      setStaffLoading(false);
    }
  };

  useEffect(() => {
    if (loggedInUser && activePage === 'Staff') fetchStaff();
  }, [activePage, loggedInUser]);

  const clearStaffForm = () => {
    setStaffName('');
    setStaffRole('');
    setStaffPhone('');
    setStaffEmail('');
    setStaffExperience('');
    setStaffStatus('Active');
    setEditingStaffId(null);
  };

  const handleStaffSubmit = async e => {
    e.preventDefault();

    const data = {
      name: staffName.trim(),
      role: staffRole.trim(),
      phone: staffPhone.trim(),
      email: staffEmail.trim(),
      experience: Number(staffExperience),
      status: staffStatus
    };

    try {
      if (editingStaffId !== null) {
        await api.put(`/staff/${editingStaffId}`, data);
        alert('Staff member updated successfully!');
      } else {
        await api.post('/staff', data);
        alert('Staff member added successfully!');
      }

      clearStaffForm();
      fetchStaff();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Unable to save staff member.');
    }
  };

  const handleEditStaff = member => {
    setEditingStaffId(member.id);
    setStaffName(member.name);
    setStaffRole(member.role);
    setStaffPhone(member.phone);
    setStaffEmail(member.email || '');
    setStaffExperience(member.experience ?? '');
    setStaffStatus(member.status || 'Active');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteStaff = async id => {
    if (!window.confirm('Are you sure you want to delete this staff member?')) return;

    try {
      await api.delete(`/staff/${id}`);
      alert('Staff member deleted successfully!');
      fetchStaff();
    } catch (err) {
      console.error(err);
      alert('Unable to delete staff member. Check whether appointments use this staff member.');
    }
  };

  // APPOINTMENT CRUD
  const fetchAppointments = async () => {
    try {
      setAppointmentLoading(true);
      setAppointmentError('');

      const response = await api.get('/appointments');
      setAppointmentRecords(response.data);
    } catch (err) {
      console.error(err);
      setAppointmentError('Unable to load appointments. Please check your backend.');
    } finally {
      setAppointmentLoading(false);
    }
  };

  const fetchAppointmentDropdowns = async () => {
    try {
      const [customerRes, serviceRes, staffRes] = await Promise.all([
        api.get('/customers'),
        api.get('/services'),
        api.get('/staff')
      ]);

      setAppointmentCustomers(customerRes.data);
      setAppointmentServices(serviceRes.data);
      setAppointmentStaff(staffRes.data);
    } catch (err) {
      console.error(err);
      setAppointmentError('Unable to load customer, service or staff details.');
    }
  };

  useEffect(() => {
    if (loggedInUser && activePage === 'Appointments') {
      fetchAppointments();
      fetchAppointmentDropdowns();
    }
  }, [activePage, loggedInUser]);

  const clearAppointmentForm = () => {
    setAppointmentCustomerId('');
    setAppointmentServiceId('');
    setAppointmentStaffId('');
    setAppointmentDate('');
    setAppointmentTime('');
    setAppointmentStatus('Pending');
    setAppointmentNotes('');
    setEditingAppointmentId(null);
  };

  // APPOINTMENT SUBMIT WITH VALIDATION
  const handleAppointmentSubmit = async e => {
    e.preventDefault();

    if (
      !appointmentCustomerId ||
      !appointmentServiceId ||
      !appointmentStaffId ||
      !appointmentDate ||
      !appointmentTime
    ) {
      alert('Please fill in all required appointment details.');
      return;
    }

    const today = new Date();

    const todayString = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, '0'),
      String(today.getDate()).padStart(2, '0')
    ].join('-');

    if (appointmentDate < todayString) {
      alert('You cannot book an appointment for a past date.');
      return;
    }

    const selectedDateTime = new Date(
      `${appointmentDate}T${appointmentTime}:00`
    );

    if (
      appointmentDate === todayString &&
      selectedDateTime < today
    ) {
      alert('You cannot book an appointment for a past time.');
      return;
    }

    const existingAppointment = appointmentRecords.find(appointment => {
      return (
        String(appointment.staff?.id) === String(appointmentStaffId) &&
        appointment.appointmentDate === appointmentDate &&
        appointment.appointmentTime?.substring(0, 5) === appointmentTime &&
        appointment.status?.toLowerCase() !== 'cancelled' &&
        appointment.id !== editingAppointmentId
      );
    });

    if (existingAppointment) {
      alert(
        'This stylist already has an appointment at the selected date and time. Please choose another time.'
      );
      return;
    }

    const data = {
      customer: {
        id: Number(appointmentCustomerId)
      },
      service: {
        id: Number(appointmentServiceId)
      },
      staff: {
        id: Number(appointmentStaffId)
      },
      appointmentDate,
      appointmentTime:
        appointmentTime.length === 5
          ? `${appointmentTime}:00`
          : appointmentTime,
      status: appointmentStatus,
      notes: appointmentNotes.trim()
    };

    try {
      if (editingAppointmentId !== null) {
        await api.put(`/appointments/${editingAppointmentId}`, data);
        alert('Appointment updated successfully!');
      } else {
        await api.post('/appointments', data);
        alert('Appointment booked successfully!');
      }

      clearAppointmentForm();

      await fetchAppointments();
      fetchDashboardData();

    } catch (err) {
      console.error('Appointment Error:', err);

      alert(
        err.response?.data?.message ||
        'Unable to save appointment. Please check the selected records.'
      );
    }
  };

  const handleEditAppointment = appointment => {
    setEditingAppointmentId(appointment.id);
    setAppointmentCustomerId(String(appointment.customer.id));
    setAppointmentServiceId(String(appointment.service.id));
    setAppointmentStaffId(String(appointment.staff.id));
    setAppointmentDate(appointment.appointmentDate);
    setAppointmentTime(appointment.appointmentTime.substring(0, 5));
    setAppointmentStatus(appointment.status);
    setAppointmentNotes(appointment.notes || '');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteAppointment = async id => {
    if (!window.confirm('Are you sure you want to delete this appointment?')) return;

    try {
      await api.delete(`/appointments/${id}`);
      alert('Appointment deleted successfully!');
      fetchAppointments();
      fetchDashboardData();
    } catch (err) {
      console.error(err);
      alert('Unable to delete appointment.');
    }
  };

  // PAYMENT CRUD
  const fetchPayments = async () => {
    try {
      setPaymentLoading(true);
      setPaymentError('');

      const [paymentResponse, appointmentResponse] = await Promise.all([
        api.get('/payments'),
        api.get('/appointments')
      ]);

      setPayments(paymentResponse.data);
      setPaymentAppointments(appointmentResponse.data);
    } catch (err) {
      console.error(err);
      setPaymentError('Unable to load payments. Please check your backend.');
    } finally {
      setPaymentLoading(false);
    }
  };

  useEffect(() => {
    if (loggedInUser && activePage === 'Payments') {
      fetchPayments();
    }
  }, [activePage, loggedInUser]);

  const clearPaymentForm = () => {
    setPaymentAppointmentId('');
    setPaymentAmount('');
    setPaymentMethod('UPI');
    setPaymentStatus('Paid');
    setPaymentDate('');
    setEditingPaymentId(null);
  };

  const handlePaymentSubmit = async e => {
    e.preventDefault();

    const data = {
      appointment: {
        id: Number(paymentAppointmentId)
      },
      amount: Number(paymentAmount),
      paymentMethod,
      paymentStatus,
      paymentDate
    };

    try {
      if (editingPaymentId !== null) {
        await api.put(`/payments/${editingPaymentId}`, data);
        alert('Payment updated successfully!');
      } else {
        await api.post('/payments', data);
        alert('Payment added successfully!');
      }

      clearPaymentForm();
      fetchPayments();
      fetchDashboardData();
    } catch (err) {
      console.error(err);
      alert(
        err.response?.data?.message ||
        'Unable to save payment. Please check the details.'
      );
    }
  };

  const handleEditPayment = payment => {
    setEditingPaymentId(payment.id);
    setPaymentAppointmentId(String(payment.appointment.id));
    setPaymentAmount(String(payment.amount));
    setPaymentMethod(payment.paymentMethod);
    setPaymentStatus(payment.paymentStatus);
    setPaymentDate(payment.paymentDate || '');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeletePayment = async id => {
    if (!window.confirm('Are you sure you want to delete this payment?')) return;

    try {
      await api.delete(`/payments/${id}`);
      alert('Payment deleted successfully!');
      fetchPayments();
      fetchDashboardData();
    } catch (err) {
      console.error(err);
      alert('Unable to delete payment.');
    }
  };

  // NAVIGATION
  const navigation = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'Appointments', icon: CalendarDays },
    { name: 'Customers', icon: Users },
    { name: 'Services', icon: Scissors },
    { name: 'Staff', icon: UserRound },
    { name: 'Payments', icon: CreditCard },
    { name: 'Settings', icon: Settings }
  ];

  // DASHBOARD CALCULATIONS
  const currentDate = new Date();

  const todayDate = [
    currentDate.getFullYear(),
    String(currentDate.getMonth() + 1).padStart(2, '0'),
    String(currentDate.getDate()).padStart(2, '0')
  ].join('-');

  const todayAppointments = dashboardData.appointments.filter(
    appointment =>
      appointment.appointmentDate === todayDate &&
      appointment.status?.toLowerCase() !== 'cancelled'
  );

  const todayRevenue = dashboardData.payments
    .filter(payment =>
      payment.paymentStatus === 'Paid' &&
      payment.paymentDate === todayDate
    )
    .reduce(
      (total, payment) => total + Number(payment.amount || 0),
      0
    );

  const totalRevenue = dashboardData.payments
    .filter(payment => payment.paymentStatus === 'Paid')
    .reduce(
      (total, payment) => total + Number(payment.amount || 0),
      0
    );

  const activeStaffCount = dashboardData.staff.filter(
    member => member.status?.toLowerCase() === 'active'
  ).length;

  const stats = [
    {
      title: 'Total Customers',
      value: dashboardData.customers.length,
      change: 'Registered',
      icon: Users
    },
    {
      title: "Today's Appointments",
      value: todayAppointments.length,
      change: 'Scheduled',
      icon: CalendarDays
    },
    {
      title: "Today's Revenue",
      value: `₹${todayRevenue.toLocaleString('en-IN')}`,
      change: 'Paid',
      icon: IndianRupee
    },
    {
      title: 'Available Staff',
      value: activeStaffCount,
      change: 'Active',
      icon: UserRound
    }
  ];

  const dashboardAppointments = [...dashboardData.appointments]
    .sort((a, b) => {
      const dateA = `${a.appointmentDate || ''} ${a.appointmentTime || ''}`;
      const dateB = `${b.appointmentDate || ''} ${b.appointmentTime || ''}`;

      return dateB.localeCompare(dateA);
    })
    .slice(0, 5);

  const popularServices = Object.values(
    dashboardData.appointments.reduce((result, appointment) => {
      const service = appointment.service;

      if (service) {
        const key = service.id;

        if (!result[key]) {
          result[key] = {
            name: service.name,
            bookings: 0,
            price: `₹${Number(service.price || 0).toLocaleString('en-IN')}`
          };
        }

        result[key].bookings += 1;
      }

      return result;
    }, {})
  ).sort((a, b) => b.bookings - a.bookings);

  // LOGIN SCREEN
  if (!loggedInUser) {
    return (
      <div className="login-page">
        <div className="login-card">

          <div className="logo-icon">
            <Scissors size={30} />
          </div>

          <h1>LuxeSalon</h1>

          <p>Sign in to manage your salon</p>

          <form onSubmit={handleLogin}>

            <input
              type="email"
              placeholder="Enter your email"
              value={loginEmail}
              onChange={e => setLoginEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Enter your password"
              value={loginPassword}
              onChange={e => setLoginPassword(e.target.value)}
              required
            />

            {loginError && (
              <p className="login-error">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              className="add-button login-submit"
              disabled={loginLoading}
            >
              {loginLoading ? 'Signing in...' : 'Login'}
            </button>

          </form>
        </div>
      </div>
    );
  }

  // MAIN APPLICATION
  return (
    <div className="app-layout">

      {/* SIDEBAR */}
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>

        <div className="logo">
          <div className="logo-icon">
            <Scissors size={25} />
          </div>
          <h2>LuxeSalon</h2>
        </div>

        <p className="menu-heading">MENU</p>

        <nav className="sidebar-nav">
          {navigation.map(item => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${activePage === item.name ? 'active' : ''}`}
                onClick={() => {
                  setActivePage(item.name);
                  setMenuOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">

          <div className="profile">
            <div className="profile-avatar">
              {(loggedInUser.name || 'U').charAt(0).toUpperCase()}
            </div>

            <div>
              <h4>{loggedInUser.name}</h4>
              <p>{loggedInUser.role}</p>
            </div>
          </div>

          <button
            type="button"
            className="view-all-button"
            onClick={handleLogout}
            style={{
              width: '100%',
              marginTop: '12px'
            }}
          >
            Logout
          </button>

        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* TOPBAR */}
        <header className="topbar">

          <div className="topbar-left">

            <button
              className="menu-button"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <Menu size={22} />
            </button>

            <div>
              <h2>{activePage}</h2>
              <p>Welcome back! Here's what's happening today.</p>
            </div>

          </div>

          <div className="topbar-right">

            <div className="search-box">
              <Search size={18} />
              <input type="text" placeholder="Search..." />
            </div>

            <button className="notification-button">
              <Bell size={20} />
              <span className="notification-dot"></span>
            </button>

            <div className="topbar-avatar">
              {(loggedInUser.name || 'U').charAt(0).toUpperCase()}
            </div>

          </div>
        </header>

        {/* DASHBOARD */}
        {activePage === 'Dashboard' && (
          <div className="dashboard-content">

            {dashboardLoading && (
              <p style={{ padding: '15px' }}>
                Loading dashboard data...
              </p>
            )}

            {dashboardError && (
              <p style={{ color: 'red', padding: '15px' }}>
                {dashboardError}
              </p>
            )}

            <section className="welcome-banner">

              <div>
                <h1>Good Morning, {loggedInUser.name}! 👋</h1>
                <p>Here's an overview of your salon's performance today.</p>
              </div>

              <button
                className="add-button"
                onClick={() => setActivePage('Appointments')}
              >
                <Plus size={18} />
                New Appointment
              </button>

            </section>

            <section className="stats-grid">

              {stats.map(stat => {
                const Icon = stat.icon;

                return (
                  <div className="stat-card" key={stat.title}>

                    <div className="stat-top">

                      <div className="stat-icon">
                        <Icon size={22} />
                      </div>

                      <span className="stat-change">
                        <TrendingUp size={14} />
                        {stat.change}
                      </span>

                    </div>

                    <h3>{stat.value}</h3>
                    <p>{stat.title}</p>

                  </div>
                );
              })}

            </section>

            <section className="content-grid">

              {/* REVENUE OVERVIEW */}
              <div className="panel revenue-panel">

                <div className="panel-header">

                  <div>
                    <h3>Revenue Overview</h3>
                    <p>Your salon's revenue performance</p>
                  </div>

                  <span className="status paid">Paid Payments</span>

                </div>

                <div className="revenue-summary">
                  <h2>₹{totalRevenue.toLocaleString('en-IN')}</h2>

                  <span>
                    <TrendingUp size={15} />
                    Total collected from paid payments
                  </span>
                </div>

                <div className="chart">

                  {[
                    { day: 'Mon', height: 45 },
                    { day: 'Tue', height: 70 },
                    { day: 'Wed', height: 55 },
                    { day: 'Thu', height: 85 },
                    { day: 'Fri', height: 65 },
                    { day: 'Sat', height: 100 },
                    { day: 'Sun', height: 75 }
                  ].map(item => (
                    <div className="chart-column" key={item.day}>

                      <div className="chart-bar-area">
                        <div
                          className="chart-bar"
                          style={{ height: `${item.height}%` }}
                        />
                      </div>

                      <span>{item.day}</span>

                    </div>
                  ))}

                </div>
              </div>

              {/* POPULAR SERVICES */}
              <div className="panel services-panel">

                <div className="panel-header">

                  <div>
                    <h3>Popular Services</h3>
                    <p>Most booked services</p>
                  </div>

                  <button
                    className="more-button"
                    onClick={() => setActivePage('Services')}
                  >
                    <MoreHorizontal size={20} />
                  </button>

                </div>

                <div className="services-list">

                  {popularServices.length === 0 ? (
                    <p style={{ padding: '15px' }}>
                      No service bookings available yet.
                    </p>
                  ) : (
                    popularServices.map(service => (
                      <div className="service-item" key={service.name}>

                        <div className="service-info">
                          <h4>{service.name}</h4>
                          <p>{service.bookings} bookings</p>
                        </div>

                        <div className="service-price">
                          <h4>{service.price}</h4>
                        </div>

                      </div>
                    ))
                  )}

                </div>
              </div>

            </section>

            {/* RECENT APPOINTMENTS */}
            <section className="panel appointments-panel">

              <div className="panel-header">

                <div>
                  <h3>Recent Appointments</h3>
                  <p>Manage your latest appointments</p>
                </div>

                <button
                  className="view-all-button"
                  onClick={() => setActivePage('Appointments')}
                >
                  View All
                </button>

              </div>

              <div className="table-wrapper">

                <table>

                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>Service</th>
                      <th>Stylist</th>
                      <th>Time</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>

                    {dashboardAppointments.length === 0 ? (
                      <tr>
                        <td
                          colSpan="7"
                          style={{
                            textAlign: 'center',
                            padding: '25px'
                          }}
                        >
                          No appointments found. Book your first appointment.
                        </td>
                      </tr>
                    ) : (
                      dashboardAppointments.map(appointment => (
                        <tr key={appointment.id}>

                          <td>
                            <div className="customer-cell">

                              <div className="customer-avatar">
                                {(appointment.customer?.name || '-')
                                  .charAt(0)
                                  .toUpperCase()}
                              </div>

                              <span>
                                {appointment.customer?.name || '-'}
                              </span>

                            </div>
                          </td>

                          <td>{appointment.service?.name || '-'}</td>
                          <td>{appointment.staff?.name || '-'}</td>

                          <td>
                            <span className="time-cell">
                              <Clock size={14} />
                              {appointment.appointmentTime?.substring(0, 5) || '-'}
                            </span>
                          </td>

                          <td>
                            ₹{Number(
                              appointment.service?.price || 0
                            ).toLocaleString('en-IN')}
                          </td>

                          <td>
                            <span
                              className={`status ${
                                (appointment.status || 'Pending').toLowerCase()
                              }`}
                            >
                              {appointment.status || 'Pending'}
                            </span>
                          </td>

                          <td>
                            <button
                              className="more-button"
                              title="View appointments"
                              onClick={() => setActivePage('Appointments')}
                            >
                              <MoreHorizontal size={18} />
                            </button>
                          </td>

                        </tr>
                      ))
                    )}

                  </tbody>
                </table>

              </div>
            </section>

          </div>
        )}

        {/* APPOINTMENTS PAGE */}
        {activePage === 'Appointments' && (
          <div className="dashboard-content">

            <section className="welcome-banner">

              <div>
                <h1>Appointment Management 📅</h1>
                <p>Schedule and manage your salon appointments.</p>
              </div>

              <h3>Total Appointments: {appointmentRecords.length}</h3>

            </section>

            <section className="panel">

              <div className="panel-header">

                <div>
                  <h3>
                    {editingAppointmentId !== null
                      ? 'Edit Appointment'
                      : 'Book New Appointment'}
                  </h3>

                  <p>Select customer, service, stylist and appointment time.</p>
                </div>

              </div>

              <form
                onSubmit={handleAppointmentSubmit}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '15px',
                  padding: '20px'
                }}
              >

                <select
                  value={appointmentCustomerId}
                  onChange={e => setAppointmentCustomerId(e.target.value)}
                  required
                >
                  <option value="">Select Customer</option>

                  {appointmentCustomers.map(customer => (
                    <option key={customer.id} value={customer.id}>
                      {customer.name}
                    </option>
                  ))}
                </select>

                <select
                  value={appointmentServiceId}
                  onChange={e => setAppointmentServiceId(e.target.value)}
                  required
                >
                  <option value="">Select Service</option>

                  {appointmentServices.map(service => (
                    <option key={service.id} value={service.id}>
                      {service.name} - ₹{service.price}
                    </option>
                  ))}
                </select>

                <select
                  value={appointmentStaffId}
                  onChange={e => setAppointmentStaffId(e.target.value)}
                  required
                >
                  <option value="">Select Stylist</option>

                  {appointmentStaff.map(member => (
                    <option key={member.id} value={member.id}>
                      {member.name} - {member.role}
                    </option>
                  ))}
                </select>

                <input
                  type="date"
                  value={appointmentDate}
                  min={new Date().toLocaleDateString('en-CA')}
                  onChange={e => setAppointmentDate(e.target.value)}
                  required
                />

                <input
                  type="time"
                  value={appointmentTime}
                  onChange={e => setAppointmentTime(e.target.value)}
                  required
                />

                <select
                  value={appointmentStatus}
                  onChange={e => setAppointmentStatus(e.target.value)}
                >
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>

                <input
                  type="text"
                  placeholder="Appointment Notes"
                  value={appointmentNotes}
                  onChange={e => setAppointmentNotes(e.target.value)}
                />

                <button type="submit" className="add-button">

                  {editingAppointmentId !== null
                    ? <Save size={18} />
                    : <Plus size={18} />}

                  {editingAppointmentId !== null
                    ? 'Update Appointment'
                    : 'Book Appointment'}

                </button>

                {editingAppointmentId !== null && (
                  <button
                    type="button"
                    className="view-all-button"
                    onClick={clearAppointmentForm}
                  >
                    <X size={18} />
                    Cancel
                  </button>
                )}

              </form>
            </section>

            <section className="panel appointments-panel">

              <div className="panel-header">

                <div>
                  <h3>All Appointments</h3>
                  <p>Appointments saved in your MySQL database.</p>
                </div>

                <button
                  className="view-all-button"
                  onClick={() => {
                    fetchAppointments();
                    fetchAppointmentDropdowns();
                  }}
                >
                  Refresh
                </button>

              </div>

              {appointmentLoading && (
                <p style={{ padding: '20px' }}>Loading appointments...</p>
              )}

              {appointmentError && (
                <p style={{ color: 'red', padding: '20px' }}>
                  {appointmentError}
                </p>
              )}

              {!appointmentLoading &&
                !appointmentError &&
                appointmentRecords.length === 0 && (
                  <p style={{ padding: '25px', textAlign: 'center' }}>
                    No appointments found. Book your first appointment above.
                  </p>
                )}

              {!appointmentLoading &&
                !appointmentError &&
                appointmentRecords.length > 0 && (
                  <div className="table-wrapper">

                    <table>

                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Customer</th>
                          <th>Service</th>
                          <th>Stylist</th>
                          <th>Date</th>
                          <th>Time</th>
                          <th>Status</th>
                          <th>Notes</th>
                          <th>Actions</th>
                        </tr>
                      </thead>

                      <tbody>

                        {appointmentRecords.map(appointment => (
                          <tr key={appointment.id}>

                            <td>{appointment.id}</td>
                            <td>{appointment.customer?.name}</td>
                            <td>{appointment.service?.name}</td>
                            <td>{appointment.staff?.name}</td>
                            <td>{appointment.appointmentDate}</td>
                            <td>{appointment.appointmentTime?.substring(0, 5)}</td>

                            <td>
                              <span
                                className={`status ${
                                  appointment.status?.toLowerCase() === 'completed'
                                    ? 'completed'
                                    : appointment.status?.toLowerCase() === 'cancelled'
                                      ? 'cancelled'
                                      : appointment.status?.toLowerCase() === 'confirmed'
                                        ? 'confirmed'
                                        : 'pending'
                                }`}
                              >
                                {appointment.status}
                              </span>
                            </td>

                            <td>{appointment.notes || '-'}</td>

                            <td>
                              <div style={{ display: 'flex', gap: '8px' }}>

                                <button
                                  type="button"
                                  className="more-button"
                                  title="Edit appointment"
                                  onClick={() => handleEditAppointment(appointment)}
                                >
                                  <Edit size={17} />
                                </button>

                                <button
                                  type="button"
                                  className="more-button"
                                  title="Delete appointment"
                                  onClick={() => handleDeleteAppointment(appointment.id)}
                                >
                                  <Trash2 size={17} />
                                </button>

                              </div>
                            </td>

                          </tr>
                        ))}

                      </tbody>
                    </table>

                  </div>
                )}

            </section>
          </div>
        )}

        {/* CUSTOMERS PAGE */}
        {activePage === 'Customers' && (
          <div className="dashboard-content">

            <section className="welcome-banner">

              <div>
                <h1>Customer Management 👥</h1>
                <p>Manage your salon customers and their details.</p>
              </div>

              <h3>Total Customers: {customers.length}</h3>

            </section>

            <section className="panel">

              <div className="panel-header">

                <div>
                  <h3>
                    {editingCustomerId !== null
                      ? 'Edit Customer'
                      : 'Add New Customer'}
                  </h3>

                  <p>Enter customer information below.</p>
                </div>

              </div>

              <form
                onSubmit={handleCustomerSubmit}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '15px',
                  padding: '20px'
                }}
              >

                <input
                  type="text"
                  placeholder="Customer Name"
                  value={customerName}
                  onChange={e => setCustomerName(e.target.value)}
                  required
                />

                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={customerPhone}
                  onChange={e => setCustomerPhone(e.target.value)}
                  required
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  value={customerEmail}
                  onChange={e => setCustomerEmail(e.target.value)}
                />

                <input
                  type="text"
                  placeholder="Address"
                  value={customerAddress}
                  onChange={e => setCustomerAddress(e.target.value)}
                />

                <button type="submit" className="add-button">

                  {editingCustomerId !== null
                    ? <Save size={18} />
                    : <Plus size={18} />}

                  {editingCustomerId !== null
                    ? 'Update Customer'
                    : 'Add Customer'}

                </button>

                {editingCustomerId !== null && (
                  <button
                    type="button"
                    className="view-all-button"
                    onClick={clearForm}
                  >
                    <X size={18} />
                    Cancel
                  </button>
                )}

              </form>
            </section>

            <section className="panel appointments-panel">

              <div className="panel-header">

                <div>
                  <h3>All Customers</h3>
                  <p>Customer records stored in your database.</p>
                </div>

                <button className="view-all-button" onClick={fetchCustomers}>
                  Refresh
                </button>

              </div>

              {loading && (
                <p style={{ padding: '20px' }}>Loading customers...</p>
              )}

              {error && (
                <p style={{ color: 'red', padding: '20px' }}>{error}</p>
              )}

              {!loading && !error && customers.length === 0 && (
                <p style={{ padding: '25px', textAlign: 'center' }}>
                  No customers found. Add your first customer above.
                </p>
              )}

              {!loading && !error && customers.length > 0 && (
                <div className="table-wrapper">

                  <table>

                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Customer</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>Address</th>
                        <th>Actions</th>
                      </tr>
                    </thead>

                    <tbody>

                      {customers.map(customer => (
                        <tr key={customer.id}>

                          <td>{customer.id}</td>

                          <td>
                            <div className="customer-cell">

                              <div className="customer-avatar">
                                {customer.name?.charAt(0).toUpperCase()}
                              </div>

                              <span>{customer.name}</span>

                            </div>
                          </td>

                          <td>{customer.phone}</td>
                          <td>{customer.email || '-'}</td>
                          <td>{customer.address || '-'}</td>

                          <td>
                            <div style={{ display: 'flex', gap: '8px' }}>

                              <button
                                type="button"
                                className="more-button"
                                onClick={() => handleEditCustomer(customer)}
                              >
                                <Edit size={17} />
                              </button>

                              <button
                                type="button"
                                className="more-button"
                                onClick={() => handleDeleteCustomer(customer.id)}
                              >
                                <Trash2 size={17} />
                              </button>

                            </div>
                          </td>

                        </tr>
                      ))}

                    </tbody>
                  </table>

                </div>
              )}

            </section>
          </div>
        )}

        {/* SERVICES PAGE */}
        {activePage === 'Services' && (
          <div className="dashboard-content">

            <section className="welcome-banner">

              <div>
                <h1>Service Management ✂️</h1>
                <p>Manage salon services, prices and durations.</p>
              </div>

              <h3>Total Services: {services.length}</h3>

            </section>

            <section className="panel">

              <div className="panel-header">

                <div>
                  <h3>
                    {editingServiceId !== null
                      ? 'Edit Service'
                      : 'Add New Service'}
                  </h3>

                  <p>Enter service details below.</p>
                </div>

              </div>

              <form
                onSubmit={handleServiceSubmit}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '15px',
                  padding: '20px'
                }}
              >

                <input
                  type="text"
                  placeholder="Service Name"
                  value={serviceName}
                  onChange={e => setServiceName(e.target.value)}
                  required
                />

                <input
                  type="text"
                  placeholder="Service Description"
                  value={serviceDescription}
                  onChange={e => setServiceDescription(e.target.value)}
                />

                <input
                  type="number"
                  placeholder="Price (₹)"
                  min="0"
                  step="0.01"
                  value={servicePrice}
                  onChange={e => setServicePrice(e.target.value)}
                  required
                />

                <input
                  type="number"
                  placeholder="Duration (minutes)"
                  min="1"
                  value={serviceDuration}
                  onChange={e => setServiceDuration(e.target.value)}
                  required
                />

                <button type="submit" className="add-button">

                  {editingServiceId !== null
                    ? <Save size={18} />
                    : <Plus size={18} />}

                  {editingServiceId !== null
                    ? 'Update Service'
                    : 'Add Service'}

                </button>

                {editingServiceId !== null && (
                  <button
                    type="button"
                    className="view-all-button"
                    onClick={clearServiceForm}
                  >
                    <X size={18} />
                    Cancel
                  </button>
                )}

              </form>
            </section>

            <section className="panel appointments-panel">

              <div className="panel-header">

                <div>
                  <h3>All Services</h3>
                  <p>Services stored in your MySQL database.</p>
                </div>

                <button className="view-all-button" onClick={fetchServices}>
                  Refresh
                </button>

              </div>

              {serviceLoading && (
                <p style={{ padding: '20px' }}>Loading services...</p>
              )}

              {serviceError && (
                <p style={{ color: 'red', padding: '20px' }}>
                  {serviceError}
                </p>
              )}

              {!serviceLoading && !serviceError && services.length === 0 && (
                <p style={{ padding: '25px', textAlign: 'center' }}>
                  No services found. Add your first service above.
                </p>
              )}

              {!serviceLoading && !serviceError && services.length > 0 && (
                <div className="table-wrapper">

                  <table>

                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Service Name</th>
                        <th>Description</th>
                        <th>Price</th>
                        <th>Duration</th>
                        <th>Actions</th>
                      </tr>
                    </thead>

                    <tbody>

                      {services.map(service => (
                        <tr key={service.id}>

                          <td>{service.id}</td>
                          <td>{service.name}</td>
                          <td>{service.description || '-'}</td>
                          <td>₹{service.price}</td>
                          <td>{service.duration} min</td>

                          <td>
                            <div style={{ display: 'flex', gap: '8px' }}>

                              <button
                                type="button"
                                className="more-button"
                                onClick={() => handleEditService(service)}
                              >
                                <Edit size={17} />
                              </button>

                              <button
                                type="button"
                                className="more-button"
                                onClick={() => handleDeleteService(service.id)}
                              >
                                <Trash2 size={17} />
                              </button>

                            </div>
                          </td>

                        </tr>
                      ))}

                    </tbody>
                  </table>

                </div>
              )}

            </section>
          </div>
        )}

        {/* STAFF PAGE */}
        {activePage === 'Staff' && (
          <div className="dashboard-content">

            <section className="welcome-banner">

              <div>
                <h1>Staff Management 👩‍💼</h1>
                <p>Manage your salon team and staff information.</p>
              </div>

              <h3>Total Staff: {staff.length}</h3>

            </section>

            <section className="panel">

              <div className="panel-header">

                <div>
                  <h3>
                    {editingStaffId !== null
                      ? 'Edit Staff Member'
                      : 'Add New Staff'}
                  </h3>

                  <p>Enter staff member details below.</p>
                </div>

              </div>

              <form
                onSubmit={handleStaffSubmit}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '15px',
                  padding: '20px'
                }}
              >

                <input
                  type="text"
                  placeholder="Staff Name"
                  value={staffName}
                  onChange={e => setStaffName(e.target.value)}
                  required
                />

                <input
                  type="text"
                  placeholder="Role (Hair Stylist, Manager...)"
                  value={staffRole}
                  onChange={e => setStaffRole(e.target.value)}
                  required
                />

                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={staffPhone}
                  onChange={e => setStaffPhone(e.target.value)}
                  required
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  value={staffEmail}
                  onChange={e => setStaffEmail(e.target.value)}
                />

                <input
                  type="number"
                  placeholder="Experience (Years)"
                  min="0"
                  value={staffExperience}
                  onChange={e => setStaffExperience(e.target.value)}
                  required
                />

                <select
                  value={staffStatus}
                  onChange={e => setStaffStatus(e.target.value)}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>

                <button type="submit" className="add-button">

                  {editingStaffId !== null
                    ? <Save size={18} />
                    : <Plus size={18} />}

                  {editingStaffId !== null
                    ? 'Update Staff'
                    : 'Add Staff'}

                </button>

                {editingStaffId !== null && (
                  <button
                    type="button"
                    className="view-all-button"
                    onClick={clearStaffForm}
                  >
                    <X size={18} />
                    Cancel
                  </button>
                )}

              </form>
            </section>

            <section className="panel appointments-panel">

              <div className="panel-header">

                <div>
                  <h3>All Staff Members</h3>
                  <p>Staff records stored in your MySQL database.</p>
                </div>

                <button className="view-all-button" onClick={fetchStaff}>
                  Refresh
                </button>

              </div>

              {staffLoading && (
                <p style={{ padding: '20px' }}>Loading staff...</p>
              )}

              {staffError && (
                <p style={{ color: 'red', padding: '20px' }}>
                  {staffError}
                </p>
              )}

              {!staffLoading && !staffError && staff.length === 0 && (
                <p style={{ padding: '25px', textAlign: 'center' }}>
                  No staff members found. Add your first staff member above.
                </p>
              )}

              {!staffLoading && !staffError && staff.length > 0 && (
                <div className="table-wrapper">

                  <table>

                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Staff Member</th>
                        <th>Role</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>Experience</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>

                    <tbody>

                      {staff.map(member => (
                        <tr key={member.id}>

                          <td>{member.id}</td>

                          <td>
                            <div className="customer-cell">

                              <div className="customer-avatar">
                                {member.name?.charAt(0).toUpperCase()}
                              </div>

                              <span>{member.name}</span>

                            </div>
                          </td>

                          <td>{member.role}</td>
                          <td>{member.phone}</td>
                          <td>{member.email || '-'}</td>
                          <td>{member.experience} years</td>

                          <td>
                            <span
                              className={`status ${
                                member.status?.toLowerCase() === 'active'
                                  ? 'completed'
                                  : 'cancelled'
                              }`}
                            >
                              {member.status || 'Inactive'}
                            </span>
                          </td>

                          <td>
                            <div style={{ display: 'flex', gap: '8px' }}>

                              <button
                                type="button"
                                className="more-button"
                                onClick={() => handleEditStaff(member)}
                              >
                                <Edit size={17} />
                              </button>

                              <button
                                type="button"
                                className="more-button"
                                onClick={() => handleDeleteStaff(member.id)}
                              >
                                <Trash2 size={17} />
                              </button>

                            </div>
                          </td>

                        </tr>
                      ))}

                    </tbody>
                  </table>

                </div>
              )}

            </section>
          </div>
        )}

        {/* PAYMENTS PAGE */}
        {activePage === 'Payments' && (
          <div className="dashboard-content">

            <section className="welcome-banner">

              <div>
                <h1>Payment Management 💳</h1>
                <p>Manage salon payments and transactions.</p>
              </div>

              <h3>Total Payments: {payments.length}</h3>

            </section>

            <section className="stats-grid">

              <div className="stat-card">

                <div className="stat-top">
                  <div className="stat-icon">
                    <IndianRupee size={22} />
                  </div>
                </div>

                <h3>
                  ₹{payments
                    .filter(p => p.paymentStatus === 'Paid')
                    .reduce(
                      (sum, p) => sum + Number(p.amount || 0),
                      0
                    )
                    .toLocaleString('en-IN')}
                </h3>

                <p>Total Revenue</p>

              </div>

              <div className="stat-card">

                <div className="stat-top">
                  <div className="stat-icon">
                    <CreditCard size={22} />
                  </div>
                </div>

                <h3>{payments.length}</h3>
                <p>Total Transactions</p>

              </div>

              <div className="stat-card">

                <div className="stat-top">
                  <div className="stat-icon">
                    <Clock size={22} />
                  </div>
                </div>

                <h3>
                  {payments.filter(
                    p => p.paymentStatus === 'Pending'
                  ).length}
                </h3>

                <p>Pending Payments</p>

              </div>

              <div className="stat-card">

                <div className="stat-top">
                  <div className="stat-icon">
                    <CheckCircle size={22} />
                  </div>
                </div>

                <h3>
                  {payments.filter(
                    p => p.paymentStatus === 'Paid'
                  ).length}
                </h3>

                <p>Paid Transactions</p>

              </div>

            </section>

            <section className="panel">

              <div className="panel-header">

                <div>
                  <h3>
                    {editingPaymentId !== null
                      ? 'Edit Payment'
                      : 'Add New Payment'}
                  </h3>

                  <p>Enter payment transaction details.</p>
                </div>

              </div>

              <form
                onSubmit={handlePaymentSubmit}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '15px',
                  padding: '20px'
                }}
              >

                <select
                  value={paymentAppointmentId}
                  onChange={e => {
                    const id = e.target.value;
                    setPaymentAppointmentId(id);

                    const selected = paymentAppointments.find(
                      a => String(a.id) === id
                    );

                    if (selected?.service?.price != null) {
                      setPaymentAmount(String(selected.service.price));
                    }
                  }}
                  required
                >
                  <option value="">Select Appointment</option>

                  {paymentAppointments.map(appointment => (
                    <option key={appointment.id} value={appointment.id}>
                      #{appointment.id} - {appointment.customer?.name} - {appointment.appointmentDate}
                    </option>
                  ))}
                </select>

                <input
                  type="number"
                  placeholder="Amount (₹)"
                  min="0.01"
                  step="0.01"
                  value={paymentAmount}
                  onChange={e => setPaymentAmount(e.target.value)}
                  required
                />

                <select
                  value={paymentMethod}
                  onChange={e => setPaymentMethod(e.target.value)}
                  required
                >
                  <option value="UPI">UPI</option>
                  <option value="Cash">Cash</option>
                  <option value="Card">Card</option>
                </select>

                <select
                  value={paymentStatus}
                  onChange={e => setPaymentStatus(e.target.value)}
                  required
                >
                  <option value="Paid">Paid</option>
                  <option value="Pending">Pending</option>
                  <option value="Failed">Failed</option>
                </select>

                <input
                  type="date"
                  value={paymentDate}
                  onChange={e => setPaymentDate(e.target.value)}
                  required
                />

                <button type="submit" className="add-button">

                  {editingPaymentId !== null
                    ? <Save size={18} />
                    : <Plus size={18} />}

                  {editingPaymentId !== null
                    ? 'Update Payment'
                    : 'Add Payment'}

                </button>

                {editingPaymentId !== null && (
                  <button
                    type="button"
                    className="view-all-button"
                    onClick={clearPaymentForm}
                  >
                    <X size={18} />
                    Cancel
                  </button>
                )}

              </form>
            </section>

            <section className="panel appointments-panel">

              <div className="panel-header">

                <div>
                  <h3>All Payments</h3>
                  <p>Payment records stored in your MySQL database.</p>
                </div>

                <button
                  className="view-all-button"
                  onClick={fetchPayments}
                >
                  Refresh
                </button>

              </div>

              {paymentLoading && (
                <p style={{ padding: '20px' }}>
                  Loading payments...
                </p>
              )}

              {paymentError && (
                <p style={{ color: 'red', padding: '20px' }}>
                  {paymentError}
                </p>
              )}

              {!paymentLoading &&
                !paymentError &&
                payments.length === 0 && (
                  <p style={{ padding: '25px', textAlign: 'center' }}>
                    No payments found. Add your first payment above.
                  </p>
                )}

              {!paymentLoading &&
                !paymentError &&
                payments.length > 0 && (
                  <div className="table-wrapper">

                    <table>

                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Customer</th>
                          <th>Appointment</th>
                          <th>Amount</th>
                          <th>Method</th>
                          <th>Date</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>

                      <tbody>

                        {payments.map(payment => (
                          <tr key={payment.id}>

                            <td>{payment.id}</td>

                            <td>
                              {payment.appointment?.customer?.name || '-'}
                            </td>

                            <td>
                              #{payment.appointment?.id}
                            </td>

                            <td>
                              ₹{Number(payment.amount).toLocaleString('en-IN')}
                            </td>

                            <td>{payment.paymentMethod}</td>
                            <td>{payment.paymentDate || '-'}</td>

                            <td>
                              <span
                                className={`status ${
                                  payment.paymentStatus?.toLowerCase() === 'paid'
                                    ? 'completed'
                                    : payment.paymentStatus?.toLowerCase() === 'failed'
                                      ? 'cancelled'
                                      : 'pending'
                                }`}
                              >
                                {payment.paymentStatus}
                              </span>
                            </td>

                            <td>
                              <div style={{ display: 'flex', gap: '8px' }}>

                                <button
                                  type="button"
                                  className="more-button"
                                  title="Edit payment"
                                  onClick={() => handleEditPayment(payment)}
                                >
                                  <Edit size={17} />
                                </button>

                                <button
                                  type="button"
                                  className="more-button"
                                  title="Delete payment"
                                  onClick={() => handleDeletePayment(payment.id)}
                                >
                                  <Trash2 size={17} />
                                </button>

                              </div>
                            </td>

                          </tr>
                        ))}

                      </tbody>
                    </table>

                  </div>
                )}

            </section>
          </div>
        )}

        {/* SETTINGS PAGE */}
        {activePage === 'Settings' && (
          <div className="page-placeholder">

            <div className="placeholder-icon">
              <Settings size={35} />
            </div>

            <h2>Settings</h2>
            <p>Salon settings will be available here.</p>

          </div>
        )}

      </main>
    </div>
  );
}

export default App;