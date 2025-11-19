import axios from 'axios';

// Cấu hình base URL cho API backend
// Có thể thay đổi thông qua biến môi trường VITE_API_BASE_URL
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

// Tạo axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interface cho User từ backend
export interface User {
  id: string;
  name: string;
  email: string;
  bio?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Interface cho SignUp request
export interface SignUpRequest {
  firstname: string;
  lastname: string;
  username: string;
  email: string;
  password: string;
}

// Interface cho SignIn request
export interface SignInRequest {
  username: string;
  email: string;
  password: string;
}

// API function để đăng ký (tạo user mới)
// LƯU Ý: Backend hiện tại chưa hỗ trợ password và username
// Đây là giải pháp tạm thời mapping data phù hợp với backend API
export const signUp = async (data: SignUpRequest): Promise<User> => {
  try {
    // Map data từ frontend sang format của backend
    // Backend CreateUserDTO: { name: string, email: string, bio?: string }
    const requestBody = {
      name: `${data.firstname} ${data.lastname}`,
      email: data.email,
      bio: `Username: ${data.username}`, // Lưu username vào bio vì backend không có trường username
      // Note: password không được lưu vì backend không có trường này
    };

    const response = await apiClient.post<User>('/users', requestBody);
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || 'Đăng ký thất bại');
    }
    throw new Error('Đã xảy ra lỗi khi đăng ký');
  }
};

// API function để đăng nhập
// LƯU Ý: Backend hiện tại chưa có authentication endpoint và không verify password
// Đây là giải pháp tạm thời chỉ check email có tồn tại không
export const signIn = async (data: SignInRequest): Promise<User> => {
  try {
    // Vì backend chưa có endpoint signin riêng, ta sẽ tìm user theo email
    // TODO: Khi backend có authentication endpoint, thay thế logic này
    const response = await apiClient.get<User[]>('/users');
    const users = response.data;
    
    // Tìm user với email khớp
    const user = users.find((u: User) => u.email === data.email);
    
    if (!user) {
      throw new Error('Email không tồn tại');
    }
    
    // Trả về user nếu tìm thấy
    // Note: Password không được verify vì backend không có trường này
    return user;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || 'Đăng nhập thất bại');
    }
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Đã xảy ra lỗi khi đăng nhập');
  }
};

// API function để lấy tất cả users
export const getAllUsers = async (): Promise<User[]> => {
  try {
    const response = await apiClient.get<User[]>('/users');
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || 'Không thể lấy danh sách người dùng');
    }
    throw new Error('Đã xảy ra lỗi');
  }
};

// API function để lấy user theo ID
export const getUserById = async (id: string): Promise<User> => {
  try {
    const response = await apiClient.get<User>(`/users/${id}`);
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || 'Không tìm thấy người dùng');
    }
    throw new Error('Đã xảy ra lỗi');
  }
};

