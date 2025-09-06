// src/services/api.ts

// ===== API Configuration =====
const API_BASE_URL = 'https://13.53.100.146:8080'; // change if using proxy or dev server

// ===== Token Helpers =====
function getToken(): string | null {
  return localStorage.getItem('token');
}

function setToken(token: string): void {
  localStorage.setItem('token', token);
}

export function logout(): void {
  localStorage.clear();
  window.location.reload();
}

export function isLoggedIn(): boolean {
  return !!getToken();
}

// ===== Generic Request Function =====
async function request(
  endpoint: string,
  method: string = 'GET',
  body: any = null,
  auth: boolean = true
): Promise<any> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (auth) {
    const token = getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  const options: RequestInit = { method, headers };
  if (body) options.body = JSON.stringify(body);

  try {
    const res = await fetch(`${API_BASE_URL}${endpoint}`, options);

    if (!res.ok) {
      let message = `Error: ${res.status}`;
      try {
        const data = await res.json();
        message = data.message || message;
      } catch {
        const text = await res.text();
        if (text) message = text;
      }
      throw new Error(message);
    }

    return res.json().catch(() => ({}));
  } catch (err) {
    console.error('API Error:', err);
    throw err;
  }
}

// ===== Auth APIs =====

export async function registerFoodPartner(partner: {
  name: string;
  email: string;
  phone: string;
  password: string;
}) {
  return request('/auth/register-food-partner', 'POST', partner, false);
}

export async function login(credentials: { email: string; password: string }) {
  const res = await request('/auth/login', 'POST', credentials, false);
  if (res.token) {
    setToken(res.token);
  }
  return res;
}

// ===== User APIs =====
export function getUserProfile() {
  return request('/auth/profile', 'GET', null, true);
}

export function updateUserProfile(data: any) {
  return request('/auth/profile', 'PUT', data, true);
}

// ===== Partner APIs =====
export function getDashboardData() {
  return request('/partner/dashboard', 'GET');
}

export function getPartnerOrders(filters?: any) {
  const query = filters ? `?${new URLSearchParams(filters).toString()}` : '';
  return request(`/partner/orders${query}`, 'GET');
}

export function updateOrderStatus(orderId: string, status: string) {
  return request(`/partner/orders/${orderId}/status`, 'PUT', { status });
}

// ===== Menu APIs =====
export function getMenuItems() {
  return request('/partner/menu', 'GET');
}

export function addMenuItem(item: any) {
  return request('/partner/menu', 'POST', item);
}

export function updateMenuItem(itemId: string, item: any) {
  return request(`/partner/menu/${itemId}`, 'PUT', item);
}

export function deleteMenuItem(itemId: string) {
  return request(`/partner/menu/${itemId}`, 'DELETE');
}
