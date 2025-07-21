import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  input,
  OnInit,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '@shared/components/button/button.component';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  templateUrl: './pagination.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaginationComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);

  public readonly amountOnDisplay = input.required<number>();
  public readonly totalRecords = input.required<number>();
  public readonly numOfPages = input.required<number>();

  protected readonly currentPage = signal(1);
  protected readonly maxVisiblePages = 2;

  protected readonly visiblePages = computed(() => {
    const totalPages = this.numOfPages();
    const current = this.currentPage();
    const maxVisible = this.maxVisiblePages;

    if (totalPages <= maxVisible) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    let startPage: number, endPage: number;

    // When near the start
    if (current <= Math.ceil(maxVisible / 2)) {
      startPage = 1;
      endPage = maxVisible;
    }
    // When near the end
    else if (current + Math.floor(maxVisible / 2) >= totalPages) {
      startPage = totalPages - maxVisible + 1;
      endPage = totalPages;
    }
    // When in the middle
    else {
      startPage = current - Math.floor(maxVisible / 2);
      endPage = current + Math.floor(maxVisible / 2);
    }

    const pages: (number | string)[] = [];

    // Always show first page
    if (startPage > 1) {
      pages.push(1);
      if (startPage > 2) {
        pages.push('...');
      }
    }

    // Add visible pages
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    // Always show last page
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        pages.push('...');
      }
      pages.push(totalPages);
    }

    return pages;
  });

  ngOnInit(): void {
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const page = Number(params.get('page'));
      this.currentPage.set(!isNaN(page) && page >= 1 ? page : 1);
    });
  }

  protected onChangePage(direction?: 'next' | 'prev', page?: number | string): void {
    if (direction === 'next') this.currentPage.update((p) => p + 1);
    else if (direction === 'prev') this.currentPage.update((p) => p - 1);
    else if (typeof page === 'number') this.currentPage.set(page);

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page: this.currentPage() },
      queryParamsHandling: 'merge',
    });
  }
}
