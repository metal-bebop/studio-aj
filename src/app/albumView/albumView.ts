import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import GLightbox from 'glightbox';
import { NgxMasonryModule } from 'ngx-masonry';
import { AlbumImage, findAlbum } from '../albums';

@Component({
  selector: 'app-album-view',
  standalone: true,
  imports: [CommonModule, NgxMasonryModule],
  templateUrl: './albumView.html',
  styleUrls: ['./albumView.scss'],
})
export class AlbumViewComponent {
  images: AlbumImage[] = [];
  title: string = '';

  private lightbox: any;

  constructor(route: ActivatedRoute, router: Router) {
    const album = findAlbum(route.snapshot.paramMap.get('albumId') ?? '');
    if (!album) {
      router.navigate(['/gallery'], { replaceUrl: true });
      return;
    }
    this.images = album.images;
    this.title = album.title;
  }

  ngAfterViewInit() {
    this.lightbox = GLightbox({
      elements: this.images.map((img) => ({
        href: img.original,
      })) as any,
    });
  }
  openLightbox(index: number) {
    if (this.lightbox) {
      this.lightbox.openAt(index);
    }
  }

  ngOnDestroy() {
    if (this.lightbox) {
      this.lightbox.destroy();
    }
  }
}
