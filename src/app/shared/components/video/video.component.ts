import {
  Component,
  input,
  viewChild,
  AfterViewInit,
  signal,
  ElementRef,
  ChangeDetectionStrategy,
} from '@angular/core';

@Component({
  selector: 'app-video',
  standalone: true,
  imports: [],
  templateUrl: './video.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VideoComponent implements AfterViewInit {
  public videoUrl = input<string>(
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  );
  protected videoPlayer = viewChild<ElementRef<HTMLVideoElement>>('videoPlayer');
  protected isPlaying = signal<boolean>(false);
  protected initialPlayingState = signal<boolean>(true);

  ngAfterViewInit() {
    const player = this.videoPlayer();
    if (player) {
      this.isPlaying.set(false);
      player.nativeElement.pause();

      player.nativeElement.addEventListener('play', () => {
        this.isPlaying.set(true);
      });
      player.nativeElement.addEventListener('pause', () => {
        this.isPlaying.set(false);
      });
    }
  }

  togglePlay() {
    const player = this.videoPlayer();
    if (player) {
      if (player.nativeElement.paused) {
        player.nativeElement.play();
      } else {
        player.nativeElement.pause();
      }

      if (this.initialPlayingState()) {
        this.initialPlayingState.set(false);
      }
    }
  }
}
