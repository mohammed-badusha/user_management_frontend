export type User = {
  id: string | number;
  first_name: string;
  last_name: string;
  email: string;
  phone_number?: string | null;
  date_of_birth?: string | null;
  created_at?: string | null;
};

export type PaginatedUsersResponse = {
  total_count: number;
  page: number;
  page_size: number;
  data: User[];
};
