import { Component, computed, inject, signal } from '@angular/core';
import { NgFor, NgIf, TitleCasePipe } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { UserService } from '../../services/user.service';
import { UserProfile } from '../../models';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [NgFor, NgIf, TitleCasePipe],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent {
  private readonly userService = inject(UserService);

  readonly users = signal<UserProfile[]>([]);
  readonly selectedId = signal<number | null>(null);
  readonly selectedUser = computed(() => {
    const current = this.users().find((user) => user.id === this.selectedId());
    return current ?? this.users()[0] ?? null;
  });

  constructor() {
    this.userService
      .getUsers()
      .pipe(takeUntilDestroyed())
      .subscribe((users) => {
        this.users.set(users);
        if (!this.selectedId() && users.length) {
          this.selectedId.set(users[0].id);
        }
      });
  }

  selectUser(id: number): void {
    this.selectedId.set(id);
  }
}
