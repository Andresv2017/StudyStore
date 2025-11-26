import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, of } from 'rxjs';
import { UserProfile } from '../models';
import { API_ENDPOINTS } from '../config/api.config';

type BackendRole = 'ROLE_ADMIN' | 'ROLE_USER' | 'ROLE_SUPPORT' | string;

interface BackendUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  enabled: boolean;
  roles: BackendRole[];
  address?: string;
  avatarUrl?: string;
}

interface PaginatedResponse<T> {
  content: T[];
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly http = inject(HttpClient);

  getUsers(page = 0, size = 20): Observable<UserProfile[]> {
    return this.http
      .get<PaginatedResponse<BackendUser>>(API_ENDPOINTS.users, {
        params: {
          page: page.toString(),
          size: size.toString()
        }
      })
      .pipe(
        map((response) => response.content.map((user) => this.toUserProfile(user))),
        catchError((error) => {
          console.error('Usuarios: error al consultar el backend', error);
          return of([]);
        })
      );
  }

  getUserById(id: number): Observable<UserProfile | undefined> {
    return this.http.get<BackendUser>(`${API_ENDPOINTS.users}/${id}`).pipe(
      map((user) => this.toUserProfile(user)),
      catchError((error) => {
        console.error(`Usuarios: error al consultar el usuario ${id}`, error);
        return of(undefined);
      })
    );
  }

  private toUserProfile(user: BackendUser): UserProfile {
    const name = [user.firstName, user.lastName].filter(Boolean).join(' ').trim() || user.email;
    return {
      id: user.id,
      name,
      email: user.email,
      phone: user.phone,
      role: this.mapRole(user.roles?.[0]),
      address: user.address,
      avatar: user.avatarUrl ?? this.buildAvatar(name)
    };
  }

  private mapRole(role?: BackendRole): UserProfile['role'] {
    switch (role) {
      case 'ROLE_ADMIN':
        return 'admin';
      case 'ROLE_SUPPORT':
        return 'support';
      default:
        return 'customer';
    }
  }

  private buildAvatar(name: string): string {
    const encoded = encodeURIComponent(name || 'Usuario');
    return `https://ui-avatars.com/api/?name=${encoded}&background=0D8ABC&color=fff`;
  }
}
