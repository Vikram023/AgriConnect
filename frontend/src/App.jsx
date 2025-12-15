import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';
import { ThemeProvider } from './context/ThemeContext';
import { CartProvider } from './context/CartContext';
import Login from './pages/auth/Login';
import AdminLogin from './pages/auth/AdminLogin';
import Register from './pages/auth/Register';
import AuthSuccess from './pages/auth/AuthSuccess';
import AddCrop from './pages/farmer/AddCrop';
import Marketplace from './pages/buyer/Marketplace';
import Cart from './pages/buyer/Cart';
import Chat from './pages/common/Chat';
import ProtectedRoute from './components/common/ProtectedRoute';
import Profile from './pages/common/Profile';
import MyCrops from './pages/farmer/MyCrops';
import OrderHistory from './pages/buyer/OrderHistory';
import FarmerOrders from './pages/farmer/FarmerOrders';
import Home from './pages/common/Home';
import CropDetails from './pages/common/CropDetails';
import WarehouseOwnerDashboard from './pages/warehouse/WarehouseOwnerDashboard';

import WarehouseList from './pages/warehouse/WarehouseList';
import AdminDashboard from './pages/admin/AdminDashboard';
import Contact from './pages/common/Contact';

import MainLayout from './components/common/MainLayout';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <SocketProvider>
          <CartProvider>
            <Router>
              <ToastContainer position="top-right" autoClose={3000} />
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/admin-login" element={<AdminLogin />} />
                <Route path="/register" element={<Register />} />
                <Route path="/auth/success" element={<AuthSuccess />} />

                {/* Landing Page */}
                <Route
                  path="/"
                  element={
                    <MainLayout>
                      <Home />
                    </MainLayout>
                  }
                />
                <Route
                  path="/contact"
                  element={
                    <MainLayout>
                      <Contact />
                    </MainLayout>
                  }
                />

                {/* Marketplace */}
                <Route
                  path="/marketplace"
                  element={
                    <ProtectedRoute allowedRoles={['farmer', 'buyer', 'warehouse_owner']}>
                      <MainLayout>
                        <Marketplace />
                      </MainLayout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/crop/:id"
                  element={
                    <ProtectedRoute allowedRoles={['farmer', 'buyer', 'warehouse_owner']}>
                      <MainLayout>
                        <CropDetails />
                      </MainLayout>
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/cart"
                  element={
                    <ProtectedRoute allowedRoles={['farmer', 'buyer', 'warehouse_owner']}>
                      <MainLayout>
                        <Cart />
                      </MainLayout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/add-crop"
                  element={
                    <ProtectedRoute allowedRoles={['farmer']}>
                      <MainLayout>
                        <AddCrop />
                      </MainLayout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/chat"
                  element={
                    <ProtectedRoute allowedRoles={['farmer', 'buyer', 'warehouse_owner']}>
                      <MainLayout>
                        <Chat />
                      </MainLayout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <MainLayout>
                        <Profile />
                      </MainLayout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/my-crops"
                  element={
                    <ProtectedRoute allowedRoles={['farmer']}>
                      <MainLayout>
                        <MyCrops />
                      </MainLayout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/orders"
                  element={
                    <ProtectedRoute allowedRoles={['buyer']}>
                      <MainLayout>
                        <OrderHistory />
                      </MainLayout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/farmer-orders"
                  element={
                    <ProtectedRoute allowedRoles={['farmer']}>
                      <MainLayout>
                        <FarmerOrders />
                      </MainLayout>
                    </ProtectedRoute>
                  }
                />

                {/* Warehouse Routes */}
                <Route
                  path="/warehouse-dashboard"
                  element={
                    <ProtectedRoute allowedRoles={['warehouse_owner']}>
                      <MainLayout>
                        <WarehouseOwnerDashboard />
                      </MainLayout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/warehouses"
                  element={
                    <ProtectedRoute allowedRoles={['farmer', 'buyer', 'warehouse_owner']}>
                      <MainLayout>
                        <WarehouseList />
                      </MainLayout>
                    </ProtectedRoute>
                  }
                />

                {/* Admin Route */}
                <Route
                  path="/admin-dashboard"
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <MainLayout>
                        <AdminDashboard />
                      </MainLayout>
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </Router>
          </CartProvider>
        </SocketProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
