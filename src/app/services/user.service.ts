import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, map, of } from 'rxjs';
import { UserProfile } from '../models';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly fallbackUsers: UserProfile[] = [
    {
      id: 1,
      name: 'María Torres',
      email: 'maria.torres@example.com',
      phone: '+52 55 1234 5678',
      role: 'admin',
      address: 'CDMX, Roma Norte',
      avatar: 'https://i.pravatar.cc/150?img=47'
    },
    {
      id: 2,
      name: 'Luis Fernández',
      email: 'luis.fernandez@example.com',
      phone: '+52 33 2468 1357',
      role: 'customer',
      address: 'Guadalajara, Centro',
      avatar: 'https://i.pravatar.cc/150?img=12'
    },
    {
      id: 3,
      name: 'Sofía López',
      email: 'sofia.lopez@example.com',
      phone: '+52 81 9988 1122',
      role: 'support',
      address: 'Monterrey, San Pedro',
      avatar: 'https://i.pravatar.cc/150?img=65'
    }
  ];

  constructor(private readonly http: HttpClient) {}

  getUsers(): Observable<UserProfile[]> {
    return this.http.get<UserProfile[]>('/api/users').pipe(
      catchError(() => of(this.fallbackUsers))
    );
  }

  getUserById(id: number): Observable<UserProfile | undefined> {
    return this.getUsers().pipe(
      map((users) => users.find((user) => user.id === id))
    );
  }
}
