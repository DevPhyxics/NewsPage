import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';
import { MarkdownModule } from 'ngx-markdown';
import { NewsModel } from '../models/news.model';
import { NewsService } from '../services/news.service';
import { takeUntil, tap } from 'rxjs';
import { BaseComponent } from '../base.component';
import { ReversePipe } from '../pipes/reverse.pipe';

@Component({
  selector: 'app-main-page',
  standalone: true,
  imports: [MarkdownModule, CommonModule, ReversePipe],
  templateUrl: './main-page.component.html',
  styleUrl: './main-page.component.scss'
})
export class MainPageComponent extends BaseComponent implements OnInit, OnDestroy, AfterViewInit {
  newsList: NewsModel[] = [];

  constructor(private newsService: NewsService) { super() }

  ngOnDestroy(): void {
    super.OnDestroy();
    this.newsService.stopSignalRConnection();
  }

  ngOnInit(): void {
    this.newsService.getAll()
      .pipe(
        takeUntil(this.$destroyed),
        tap((data: NewsModel[]) => {
          this.newsList = data;
        })
      ).subscribe();

    this.newsService.startSignalRConnection();
  }

  ngAfterViewInit(): void {
    this.newsService.getNew()
      .pipe(
        takeUntil(this.$destroyed),
        tap((data: NewsModel) => {
          this.newsList.unshift(data);
        })
      ).subscribe();
  }

  formatDate(date: Date): string {
    const dt = new Date(date);

    const hours = String(dt.getHours()).padStart(2, '0');
    const minutes = String(dt.getMinutes()).padStart(2, '0');
    const day = String(dt.getDate()).padStart(2, '0');
    const month = String(dt.getMonth() + 1).padStart(2, '0');
    const year = dt.getFullYear();

    return `${hours}:${minutes} ${day}/${month}/${year}`;
  }
}
