import { Component, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ProductsService } from '@products/services/products.service';
import { PaginationService } from '@shared/components/pagination/pagination.service';
import { ProductTableComponent } from '../../../products/components/product-table/product-table.component';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { Router, RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-products-admin-page',
  standalone: true,
  imports: [ProductTableComponent, PaginationComponent, RouterLink],
  templateUrl: './products-admin-page.component.html',
})
export class ProductsAdminPageComponent {
  private router = inject(Router);
  private productsService = inject(ProductsService);
  paginationService = inject(PaginationService);

  productsPerPage = signal(10);

  selectedIds = signal<string[]>([]);

  productsResource = rxResource({
    request: () => ({
      page: this.paginationService.currentPage() - 1,
      limit: this.productsPerPage(),
    }),
    loader: ({ request }) => {
      return this.productsService.getProducts({
        offset: request.page * request.limit,
        limit: request.limit,
      });
    },
  });

  async onDeleteSelected() {
    const ids = this.selectedIds();

    if (ids.length === 0) return;

    const confirmed = confirm(`¿Seguro que quieres eliminar ${ids.length} producto(s)?`);
    if (!confirmed) return;

    for (const id of ids) {
      await firstValueFrom(this.productsService.deleteProduct(id));
    }

    // limpiar selección
    this.selectedIds.set([]);

    // opcional: recargar listado
    this.productsResource.reload();
  }
}
