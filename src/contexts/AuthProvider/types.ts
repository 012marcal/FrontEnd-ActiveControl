// export interface IUser {
//   email?: string;
//   user?: string;
//   token?: string;
// }

// export interface IContext extends IUser {
//   isAuthenticated: boolean;
//   loading: boolean;
//   authenticated: (email: string, password: string) => Promise<void>;
//   logout: () => void;
// }

// export interface IAuthProvider {
//   children: React.ReactNode;
// }

export interface IUser {
  email?: string;
  name?: string;
  token?: string;
}

export interface IContext extends IUser {
  isAuthenticated: boolean;
  loading: boolean;
  user: IUser | null | undefined;
  authenticated: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export interface IAuthProvider {
  children: React.ReactNode;
}
