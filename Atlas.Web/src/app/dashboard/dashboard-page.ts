import { Component } from '@angular/core';

import { Connection } from './connection/connection';

@Component({
  selector: 'app-dashboard-page',
  imports: [Connection],
  templateUrl: './dashboard-page.html',
})
export class DashboardPage {}
