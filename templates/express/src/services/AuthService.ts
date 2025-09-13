import { Request } from 'express';
import { UserService } from './UserService';
import { User } from '../types/User';

export interface RegisterData {
  email: string;
  password: string;
  name: string;
}

export interface LoginResult {
  user: User;
  token: string; // In a real app, this would be a JWT token
}

export class AuthService {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  /**
   * Register new user
   */
  public async register(data: RegisterData): Promise<LoginResult> {
    const { email, password, name } = data;

    // Check if user already exists
    const existingUser = await this.userService.getUserByEmail(email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    // Create new user
    const newUser = await this.userService.createUser({
      email,
      name,
      // In a real app, you would hash the password
    });

    // Generate token (in a real app, this would be a JWT)
    const token = this.generateToken(newUser.id);

    return {
      user: newUser,
      token,
    };
  }

  /**
   * Login user
   */
  public async login(email: string, password: string): Promise<LoginResult> {
    // Find user by email
    const user = await this.userService.getUserByEmail(email);
    if (!user) {
      throw new Error('Invalid email or password');
    }

    // In a real app, you would verify the password hash
    // For demo purposes, we'll accept any password
    if (!password) {
      throw new Error('Password is required');
    }

    // Generate token
    const token = this.generateToken(user.id);

    return {
      user,
      token,
    };
  }

  /**
   * Get current user from request
   */
  public async getCurrentUser(req: Request): Promise<User | null> {
    // In a real app, you would extract and verify the JWT token
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new Error('No valid token provided');
    }

    const token = authHeader.substring(7);
    const userId = this.verifyToken(token);
    
    if (!userId) {
      throw new Error('Invalid token');
    }

    return await this.userService.getUserById(userId);
  }

  /**
   * Generate a simple token (in a real app, use JWT)
   */
  private generateToken(userId: string): string {
    // This is a simple demo token
    // In a real app, use jsonwebtoken library
    return `demo-token-${userId}-${Date.now()}`;
  }

  /**
   * Verify token (in a real app, verify JWT)
   */
  private verifyToken(token: string): string | null {
    // This is a simple demo token verification
    // In a real app, use jsonwebtoken library
    if (token.startsWith('demo-token-')) {
      const parts = token.split('-');
      return parts[2] || null;
    }
    return null;
  }
}
