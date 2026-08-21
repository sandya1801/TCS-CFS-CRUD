export interface User {
  id: number;
  name: string;
  age: number;
  city: string;
  state: string;
  pincode: string;
}

export interface CreateUser {
  name: string;
  age: number;
  city: string;
  state: string;
  pincode: string;
}

// Change this port to the port used by your ASP.NET Core API
const API_URL = "http://localhost:5003/api/Users";

// GET - Get all users
export const getUsers = async (): Promise<User[]> => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return await response.json();
};

// GET - Get user by ID
export const getUserById = async (id: number): Promise<User> => {
  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch user");
  }

  return await response.json();
};

// POST - Create user
export const createUser = async (
  user: CreateUser
): Promise<User> => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });

  if (!response.ok) {
    throw new Error("Failed to create user");
  }

  return await response.json();
};

// PUT - Update user
export const updateUser = async (
  id: number,
  user: User
): Promise<void> => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });

  if (!response.ok) {
    throw new Error("Failed to update user");
  }
};

// DELETE - Delete user
export const deleteUser = async (
  id: number
): Promise<void> => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete user");
  }
};