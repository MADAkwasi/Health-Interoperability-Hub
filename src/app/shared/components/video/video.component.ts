import { Component, input, ElementRef, ViewChild, AfterViewInit, signal } from '@angular/core';

@Component({
  selector: 'app-video',
  standalone: true,
  imports: [],
  templateUrl: './video.component.html',
})
export class VideoComponent implements AfterViewInit {
  public videoUrl = input<string>(
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  );
  @ViewChild('videoPlayer') videoPlayer!: ElementRef<HTMLVideoElement>;
  protected isPlaying = signal<boolean>(false);
  protected initialPlayingState = signal<boolean>(true);

  ngAfterViewInit() {
    this.isPlaying.set(false);

    this.videoPlayer.nativeElement.addEventListener('play', () => {
      this.isPlaying.set(true);
    });
    this.videoPlayer.nativeElement.addEventListener('pause', () => {
      this.isPlaying.set(false);
    });
  }

  togglePlay() {
    if (this.videoPlayer.nativeElement.paused) {
      this.videoPlayer.nativeElement.play();
    } else {
      this.videoPlayer.nativeElement.pause();
    }

    if (this.initialPlayingState()) {
      this.initialPlayingState.set(false);
    }
  }
}
