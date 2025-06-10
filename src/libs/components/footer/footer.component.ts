import { CommonModule } from '@angular/common';
import { Component, signal, input } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  private readonly year = new Date().getFullYear();
  public hasPrimaryNavLinks = input<boolean>(true);

  public readonly currentYear = signal<number>(this.year);

  public readonly primaryNavlinks = [
    { label: 'Patients', route: '/patients' },
    { label: 'Providers', route: '/providers' },
    { label: 'Admins', route: '/admins' },
  ];

  public readonly SecondaryNavlinks = [
    { label: 'Privacy Policy', route: '/privacy-policy' },
    { label: 'Terms of Service', route: '/terms-of-service' },
    { label: 'Cookies Settings', route: '/cookies-settings' },
  ];

  public readonly SocialLinks = [
    {
      label: 'Facebook Icon',
      url: 'https://www.facebook.com/',
      icon: './images/Facebook.png',
    },
    {
      label: 'Instagram Icon',
      url: 'https://www.instagram.com/',
      icon: './images/Instagram.png',
    },
    {
      label: 'X Icon',
      url: 'https://www.twitter.com/',
      icon: './images/X.png',
    },
    {
      label: 'LinkedIn Icon',
      url: 'https://www.linkedin.com/',
      icon: './images/LinkedIn.png',
    },
    {
      label: 'YouTube Icon',
      url: 'https://www.youtube.com/',
      icon: './images/YouTube.png',
    },
  ];
}
