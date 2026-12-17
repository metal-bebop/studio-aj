import { Component } from '@angular/core';
import { AlbumThumbComponent } from '../albumThumb/albumThumb';
import { CommonModule } from '@angular/common';
import { ALBUMS } from '../albums';

@Component({
  selector: 'app-album-collection',
  standalone: true,
  imports: [CommonModule, AlbumThumbComponent],
  templateUrl: './albumCollection.html',
  styleUrl: './albumCollection.scss',
})
export class AlbumCollectionComponent {
  protected albums = ALBUMS;
}
