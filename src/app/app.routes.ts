import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Dashboard } from './components/dashboard/dashboard';
import { AuthGuard } from './guards/auth-guard';
import { TransferBalance } from './components/transfer-balance/transfer-balance';
import { Statement } from './components/statement/statement';
import { CreateUser } from './components/create-user/create-user';
import { Downline } from './components/downline/downline';
import { AdminSummaryComponent } from './components/admin-summary/admin-summary.component';

export const routes: Routes = [
    { path: 'login', component: Login },
    { path: 'dashboard', component: Dashboard, canActivate: [AuthGuard] },
    { path: 'create_user', component: CreateUser, canActivate: [AuthGuard] },
    { path: 'transfer_balance', component: TransferBalance, canActivate: [AuthGuard] },
    { path: 'statement', component: Statement, canActivate: [AuthGuard] },
    { path: 'downline', component: Downline, canActivate: [AuthGuard] },
    { path: 'admin_summary', component: AdminSummaryComponent, canActivate: [AuthGuard] },
    { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
    { path: '**', redirectTo: '/dashboard' }
];