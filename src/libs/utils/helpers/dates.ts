import { DatePipe } from '@angular/common';

export const formatDate = (input: string): string => {
  const datePipe = new DatePipe('en-US');
  const formatted = datePipe.transform(input, 'yyyy-MM-dd') ?? '';
  return formatted;
};
