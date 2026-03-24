import { Component, signal } from '@angular/core';
import { AdminZoneService } from '../../services/admin-zone-service';
import { ResponseAdminBusiness } from '../../responses/responseadminbusiness';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { Inject, inject } from '@angular/core';
import DataTable from 'datatables.net-bs5';

@Component({
  selector: 'app-index-admin-zone',
  imports: [],
  templateUrl: './index-admin-zone.html',
  styleUrl: './index-admin-zone.css',
})
export class IndexAdminZone {

  private Route_To_Form = inject(Router);
  private Admin_Zone_Service = inject(AdminZoneService);

  public users = signal<ResponseAdminBusiness[]>([]);
  public isLoading = signal<boolean>(true);
  public errorMessage = signal<string | null>(null);

  ngOnInit(): void
  {
    this.loadUsers();
  }

  loadUsers(): void
  {
    this.isLoading.set(true);

    this.Admin_Zone_Service.getUsers().subscribe({
      next: (response) => {
        if (response.success)
        {
          this.users.set(response.data);
        }
        else
        {
          this.errorMessage.set(response.message);
        }

        this.isLoading.set(false);
      },
      error: (err) => {
        this.errorMessage.set('Error al cargar usuarios!');
        console.log(err);
        this.isLoading.set(false);
      }
    });
  }
  
  ToForm(): void
  {
    this.Route_To_Form.navigate(['privatelayout/adminzone/store/']);
  }

}
