import { Injectable } from '@angular/core';
import { NewsModel } from '../models/news.model';
import { catchError, map, Observable, of, Subject } from 'rxjs';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { CreateNewsRequest } from '../admin/create-news-request.model';
import * as signalR from '@microsoft/signalr';
import { BASE_URL } from '../configurations/http-interceptor.service';

@Injectable({
  providedIn: 'root'
})
export class NewsService {
  private hubConnection: signalR.HubConnection;
  private apiController = 'news';
  private addedNews: Subject<NewsModel> = new Subject<NewsModel>();

  constructor(private httpClient: HttpClient) {
    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl(BASE_URL + this.apiController + '/hub', {
        skipNegotiation: true,
        transport: signalR.HttpTransportType.WebSockets
      })
      .build();
  }

  startSignalRConnection(): void {
    this.hubConnection
      .start()
      .then(() => {
        this.hubConnection.on('ReceiveNews', (newsModel: NewsModel) => {
          this.addedNews.next(newsModel);
        });
      })
      .catch(err => console.error('Error starting SignalR connection: ' + err));
  }

  stopSignalRConnection(): void {
    this.hubConnection.stop();
  }

  add(news: CreateNewsRequest): Observable<boolean> {
    return this.httpClient.post<any>(this.apiController, news, { observe: 'response' })
      .pipe(
        map((response: HttpResponse<any>) => {
          return response.status >= 200 && response.status < 300;
        }),
        catchError(() => {
          return of(false);
        })
      );
  }

  getNew(): Observable<NewsModel> {
    return this.addedNews.asObservable();
  }

  getAll(): Observable<NewsModel[]> {
    return this.httpClient.get<NewsModel[]>(this.apiController + "/all");
  }

}
