import { Component, OnDestroy, OnInit } from '@angular/core';
import { NewsModel } from '../models/news.model';
import { FormsModule } from '@angular/forms';
import { MarkdownModule } from 'ngx-markdown';
import { LMarkdownEditorModule, MdEditorOption } from 'ngx-markdown-editor';
import { CreateNewsRequest } from './create-news-request.model';
import { NewsService } from '../services/news.service';
import { AuthCookieService } from '../services/authCookie.service';
import { last, takeLast, takeUntil, takeWhile, tap } from 'rxjs';
import { Router } from '@angular/router';


@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [FormsModule, MarkdownModule, LMarkdownEditorModule],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss'
})
export class AdminComponent implements OnInit, OnDestroy {
  news!: CreateNewsRequest;
  private destroyed: boolean = false;

  editorOptions: MdEditorOption = {
    showBorder: true
  }

  constructor(private newsService: NewsService,
    private cookieService: AuthCookieService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.clear();

    this.cookieService.isAuthenticated()
      .pipe(
        takeWhile(() => !this.destroyed),
        tap((isAuth) => {
          if (!isAuth) {
            this.router.navigate(['/']);
          }
        }))
      .subscribe();
  }

  onSubmit() {
    if (this.news.title && this.news.content) {
      this.newsService.add(this.news).subscribe();
      this.clear();
    }
  }
  clear() {
    this.news = { title: '', content: '' };;
  }

  fillTest() {
    this.news = { ...this.testObject };
  }

  testObject: CreateNewsRequest = {
    title: "News",
    content: `##### Cu toții știu cine sunt surorile Osoianu, dar nu toți cunosc că, în satul lor de baștină - Horești, raionul Fălești există și un muzeul care se numește „Casa Părintească” a Surorilor Osoianu. Acolo sunt păstrate obiectele familiei, instrumentele lor de altădată, un război de țesut, ținutele de mireasă, de mire ale părinților şi multe alte unelte dobândite de la săteni. Oamenii locului, au contribuit și ei la valorificarea patrimoniului cultural local.
![](https://i.simpalsmedia.com/point.md/news/809x456/be9710e65a119478095724840574721c.jpg)

Casa Părintească unde au locuit Surorile Osoianu a fost restaurată, dar s-a păstrat autenticitatea ei. La amenajare au ajutat și oamenii din localitate, transmite Știri.md, cu referire la [tvrmoldova.md](https://tvrmoldova.md/article/e0b775333af988cb/acasa-la-surorile-osoianu-in-vizita-la-muzeul-casa-parinteasca-a-surorilor-osoianu-de-la-horesti-raionul-falesti.html). 

În Casa Mare găsim mai multe amintiri ale Osoiencelor - din perioada copilăriei, dar și din activitatea lor artistică. Într-o altă odaie, vedem instrumentele la care au cântat cândva artistele.

Cântărețele vin la Casa Muzeu de fiecare dată când au ocazia. Tot aici este organizat și Festivalul „La izvorul Osoiencelor”, ajuns deja la a noua ediție.

Ușile muzeului sunt mereu deschise pentru vizitatori.`
  }

  ngOnDestroy(): void {
    this.destroyed = true;
  }
}
