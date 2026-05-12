import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserService } from '../services/user';

export const roleGuard = (expectedRole: string): CanActivateFn => () => {
  const userService = inject(UserService);
  const router = inject(Router);

  if (userService.isLoggedIn() && userService.getRole().toLowerCase() === expectedRole.toLowerCase()) {
    return true;
  }

  return router.createUrlTree(['/home']);
};
