import {
  Component,
  input,
  output,
  TemplateRef,
  contentChild,
  OnInit,
  OnDestroy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { InputComponent } from '@shared/components/input/input.component';
import { ActionType, TableColumn, TableRow } from '@shared/models/sharing-table';
import { Subscription } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
import { tableColumns, tableData } from '@shared/constants/tabledate';
import { LucideAngularModule, Search, X } from 'lucide-angular';
import { PaginationComponent, LoaderComponent } from '@shared/components';
import { ThemedLoaderComponent } from '@shared/components/themed-loader/themed-loader.component';

@Component({
  selector: 'app-sharing-table',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputComponent,
    LucideAngularModule,
    PaginationComponent,
    ThemedLoaderComponent,
    LoaderComponent,
  ],
  templateUrl: './sharing-table.component.html',
})
export class SharingTableComponent implements OnInit, OnDestroy {
  public readonly title = input('');
  public readonly subtitle = input('');
  public readonly showSearchInput = input(false);
  public readonly showActionType = input<ActionType>('NONE');
  public readonly searchPlaceholder = input('Search...');
  public readonly headerImagePath = input('./images/vitals.svg');
  public readonly columns = input<TableColumn[]>(tableColumns);
  public readonly data = input<TableRow[]>(tableData);
  public readonly actionLabel = input('Actions');
  public readonly searchControl = input<FormControl<string | null>>(new FormControl(''));
  public readonly totalRecords = input(0);
  public readonly amountOnDisplay = input(0);
  public readonly numOfPages = input(0);
  public readonly searchPlaceHolder = input('');
  public readonly isLoading = input(false);
  public readonly updatingIds = input<number[]>([]);

  public readonly searchChange = output<string>();
  public readonly actionClick = output<{ action: string; row: TableRow; index: number }>();

  private searchSub?: Subscription;
  public icons = { Search, X };
  protected readonly actionTemplate =
    contentChild<TemplateRef<{ $implicit: TableRow; index: number }>>('actionTemplate');

  protected isString(value: unknown): value is number {
    return typeof value === 'number' || typeof value === 'string';
  }

  protected clearSearch() {
    if (this.searchControl()) {
      this.searchControl().setValue('');
    }
  }

  protected onSearchChange(value: string) {
    this.searchChange.emit(value);
  }

  protected onActionClick(action: string, row: TableRow, index: number) {
    this.actionClick.emit({ action, row, index });
  }

  ngOnInit() {
    if (this.showSearchInput() && this.searchControl()) {
      this.searchSub = this.searchControl()
        .valueChanges.pipe(debounceTime(500))
        .subscribe((value) => {
          this.searchChange.emit(value ?? '');
        });
    }
  }

  ngOnDestroy() {
    this.searchSub?.unsubscribe();
  }
}
