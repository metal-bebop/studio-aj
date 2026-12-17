import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Album } from '../albums';

@Component({
  selector: 'app-album-thumb',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './albumThumb.html',
  styleUrl: './albumThumb.scss',
})
export class AlbumThumbComponent {
  @Input({ required: true }) album!: Album;
}
