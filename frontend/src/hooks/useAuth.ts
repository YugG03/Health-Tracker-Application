import {
  useQuery,
  useMutation,
  useQueryClient,
  QueryClient,
} from "@tanstack/react-query";
import { useEffect } from "react";
import API from "../api/client"; // Ensure this client handles authorization headers
import { useStore } from "../store/useStore";
import { User } from "../types";

// Note: Ensure your API client (../api/client) has an interceptor
// to automatically attach the 'Authorization: Bearer <token>' header
// to all requests after the token is set in localStorage.

// -----------------------------
// GET AUTHENTICATED USER
// -----------------------------
export const useMe = () => {
  const { setUser } = useStore();

  const query = useQuery<User | null, Error>({
    queryKey: ["me"],
    queryFn: async (): Promise<User | null> => {
      debugger; // Use these to step through execution in browser dev tools
      const res = await API.get<{ user: User }>("/auth/me");
      console.log("useMe - fetched user:", res.data?.user);
      debugger;
      return res.data?.user ?? null;
    },
    // Only fetch if a token is present in localStorage
    enabled: !!localStorage.getItem("token"),
    retry: false, // Prevents automatic retries for auth check if it fails
  });

  // Sync the Zustand store user state with the react-query data
  useEffect(() => {
    if (query.isSuccess) {
      setUser(query.data || null);
    }
  }, [query.isSuccess, query.data, setUser]);

  // Handle errors (e.g., token expired or invalid)
  useEffect(() => {
    if (query.isError) {
      localStorage.removeItem("token");
      setUser(null);
    }
  }, [query.isError, setUser]);

  return query;
};

// -----------------------------
// LOGIN
// -----------------------------
export const useLogin = () => {
  const qc = useQueryClient();
  const { setUser } = useStore();

  const mutation = useMutation<
    { token: string; user: User },
    Error,
    { email: string; password: string }
  >({
    mutationFn: async (payload) => {
      const res = await API.post<{ token: string; user: User }>(
        "/auth/login",
        payload
      );
      return res.data;
    },
  });

  useEffect(() => {
    if (mutation.isSuccess && mutation.data?.token) {
      localStorage.setItem("token", mutation.data.token);
      setUser(mutation.data.user || null);
      qc.invalidateQueries({ queryKey: ["me"] });
    }
  }, [mutation.isSuccess, mutation.data, qc, setUser]);

  return mutation;
};

// -----------------------------
// REGISTER
// -----------------------------
export const useRegister = () => {
  const qc = useQueryClient();
  const { setUser } = useStore();

  const mutation = useMutation<
    { token: string; user: User },
    Error,
    { email: string; password: string; name?: string }
  >({
    mutationFn: async (payload) => {
      const res = await API.post<{ token: string; user: User }>(
        "/auth/register",
        payload
      );
      return res.data;
    },
  });

  useEffect(() => {
    if (mutation.isSuccess && mutation.data?.token) {
      localStorage.setItem("token", mutation.data.token);
      setUser(mutation.data.user || null);
      qc.invalidateQueries({ queryKey: ["me"] });
    }
  }, [mutation.isSuccess, mutation.data, qc, setUser]);

  return mutation;
};

// -----------------------------
// LOGOUT
// -----------------------------
export const useLogout = () => {
  const qc = useQueryClient();
  const { setUser } = useStore();

  return () => {
    localStorage.removeItem("token");
    setUser(null);
    // Clear the entire query cache upon logout
    qc.clear();
  };
};
