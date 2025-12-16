import { CurrencyPipe } from '@angular/common';
import { Component, EventEmitter, Output, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '@products/interfaces/product.interface';
import { ProductImagePipe } from '@products/pipes/product-image.pipe';

@Component({
  selector: 'product-table',
  standalone: true,
  imports: [ProductImagePipe, RouterLink, CurrencyPipe],
  templateUrl: './product-table.component.html',
})
export class ProductTableComponent {
  products = input.required<Product[]>();

  // ✅ emite los IDs seleccionados
  @Output() selectionChange = new EventEmitter<string[]>();

  // guardamos selección
  private selectedSet = signal<Set<string>>(new Set());

  isSelected(id: string): boolean {
    return this.selectedSet().has(id);
  }

  toggleOne(id: string, checked: boolean) {
    const next = new Set(this.selectedSet());
    checked ? next.add(id) : next.delete(id);
    this.selectedSet.set(next);
    this.selectionChange.emit([...next]);
  }

  toggleAll(checked: boolean) {
    const next = new Set<string>();

    if (checked) {
      for (const p of this.products()) next.add(p.id);
    }

    this.selectedSet.set(next);
    this.selectionChange.emit([...next]);
  }

  allSelected(): boolean {
    const list = this.products();
    if (list.length === 0) return false;
    return list.every(p => this.selectedSet().has(p.id));
  }

  someSelected(): boolean {
    const list = this.products();
    if (list.length === 0) return false;

    const selectedCount = [...this.selectedSet()].filter(id => list.some(p => p.id === id)).length;
    return selectedCount > 0 && selectedCount < list.length;
  }
}
