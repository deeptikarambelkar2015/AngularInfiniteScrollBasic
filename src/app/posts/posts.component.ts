import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { InfiniteScrollDirective } from '../infinite-scroll.directive';

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [CommonModule, HttpClientModule, InfiniteScrollDirective],
  templateUrl: './posts.component.html'
})
export class PostsComponent implements OnInit {

  posts: any[] = [];
  limit = 10;
  skip = 0;
  loading = false;
  hasMore = true;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadPosts();
  }

  loadPosts() {
    if (this.loading || !this.hasMore) return;

    this.loading = true;

    this.http
      .get<any>(`https://dummyjson.com/posts?limit=${this.limit}&skip=${this.skip}`)
      .subscribe(res => {
        this.posts.push(...res.posts);
        this.skip += this.limit;
        this.loading = false;

        if (this.skip >= res.total) {
          this.hasMore = false;
        }
      });
  }
}
