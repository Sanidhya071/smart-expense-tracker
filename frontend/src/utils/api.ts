const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  [key: string]: any;
}

class ApiClient {
  private getHeaders(customHeaders: Record<string, string> = {}): Record<string, string> {
    return {
      'Content-Type': 'application/json',
      ...customHeaders,
    };
  }

  private async handleResponse<T>(response: Response): Promise<ApiResponse<T>> {
    const contentType = response.headers.get('content-type');
    let data: any = {};
    
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else {
      data = { message: await response.text() };
    }

    if (!response.ok) {
      const errorMessage = data.message || `Request failed with status ${response.status}`;
      throw new Error(errorMessage);
    }

    return data;
  }

  public async get<T>(path: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    const url = `${API_BASE_URL}${path}`;
    const headers = this.getHeaders((options.headers as Record<string, string>) || {});
    
    const response = await fetch(url, {
      ...options,
      method: 'GET',
      headers,
      credentials: 'include', // Important for cookies
    });

    return this.handleResponse<T>(response);
  }

  public async post<T>(path: string, body: any, options: RequestInit = {}): Promise<ApiResponse<T>> {
    const url = `${API_BASE_URL}${path}`;
    const headers = this.getHeaders((options.headers as Record<string, string>) || {});

    const response = await fetch(url, {
      ...options,
      method: 'POST',
      headers,
      body: JSON.stringify(body),
      credentials: 'include', // Important for cookies
    });

    return this.handleResponse<T>(response);
  }

  public async put<T>(path: string, body: any, options: RequestInit = {}): Promise<ApiResponse<T>> {
    const url = `${API_BASE_URL}${path}`;
    const headers = this.getHeaders((options.headers as Record<string, string>) || {});

    const response = await fetch(url, {
      ...options,
      method: 'PUT',
      headers,
      body: JSON.stringify(body),
      credentials: 'include', // Important for cookies
    });

    return this.handleResponse<T>(response);
  }

  public async delete<T>(path: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    const url = `${API_BASE_URL}${path}`;
    const headers = this.getHeaders((options.headers as Record<string, string>) || {});

    const response = await fetch(url, {
      ...options,
      method: 'DELETE',
      headers,
      credentials: 'include', // Important for cookies
    });

    return this.handleResponse<T>(response);
  }
}

export const api = new ApiClient();
