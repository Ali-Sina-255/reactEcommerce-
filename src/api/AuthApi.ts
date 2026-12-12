import axiosClient from './axiosClinet';
export interface AuthPayload {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  user: {
    id: number;
    name: string;
    email: string;
  };
}

const authApi = {
  register: async (data: AuthPayload): Promise<AuthResponse> => {
    const response = await axiosClient.post<AuthResponse>('/auth/register', data);

    return response.data;
  },

  login: async (email: string, password: string): Promise<AuthResponse> => {
    const formData = new URLSearchParams();

    formData.append('username', email);
    formData.append('password', password);

    const response = await axiosClient.post<AuthResponse>('/auth/login', formData, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });

    return response.data;
  },

  refresh: async (refreshToken: string): Promise<AuthResponse> => {
    const response = await axiosClient.post<AuthResponse>('/auth/refresh', {
      refresh_token: refreshToken,
    });

    return response.data;
  },

  getMe: async () => {
    const response = await axiosClient.get('/auth/me');
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  },
};

export default authApi;
