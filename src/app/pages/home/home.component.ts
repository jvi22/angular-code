import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit, OnDestroy {
  clients = [
    { name: 'Usha Martin', logo: 'logos/01-UM-Portfolio-logos-01.png' },
    { name: 'AM/NS India', logo: 'logos/amns_transparent.bf237bba696c0751e0b1.png' },
    { name: 'JSW', logo: 'logos/jsw-logo-jv.webp' },
    { name: 'IFFCO', logo: 'logos/IFFCO_PNG.png' },
    { name: 'NPCL', logo: 'logos/NPCL_logo.png' },
    { name: 'IMFA', logo: 'logos/IMFA.NS_BIG-9da63c34.png' },
    { name: 'NTPC', logo: 'logos/NTPC_Logo.svg.png' },
    { name: 'TATA', logo: 'logos/tata-logo-tata-icon-transparent-free-png.webp' },
    { name: 'VEDANTA', logo: 'logos/VEDL.NS_BIG-0477ef61.png' },
    { name: 'OMFED', logo: 'logos/en-omfed-logo.png' },
    { name: 'Enzen', logo: 'logos/Enzen_logo.png' },
    { name: 'PWC', logo: 'logos/pwc-vector-logo-115742509064gzxeo8ego.png' },
    { name: 'Jindal Steel & Power', logo: 'logos/Jindal_Steel_and_Power_Logo.svg.png' },
    { name: 'SAIL', logo: 'logos/steel-authority-of-india-vector-logo.png' },
    { name: 'Hindalco Aditya Birla ', logo: 'logos/HINDALCO.NS_BIG-74d05e6c.png' },
    { name: 'JK PAPER LTD.', logo: 'logos/Jk-paper-scaled.png' },
    { name: 'VISA STEEL', logo: 'logos/VisaSteel_64156000_27244.webp' },
    { name: 'OPGC', logo: 'logos/yhri7PIN_400x400.jpg' },
    { name: 'Aditya Birla Group', logo: 'logos/Aditya-Birla-Group-logo.png' },
    
  ];
  cpuUsage = 0.0;
  ramUsage = 2.15;
  currentTime = new Date();
  chartPoints: number[] = [80, 75, 82, 70, 45, 50, 55, 40, 60, 65];
  private intervals: any[] = [];
  isMarqueePaused = false;
  isChartPaused = false;

  ngOnInit() {
    this.intervals.push(setInterval(() => this.cpuUsage = parseFloat((Math.random() * 15).toFixed(1)), 2000));
    this.intervals.push(setInterval(() => this.ramUsage = parseFloat((2.0 + Math.random() * 0.5).toFixed(2)), 3000));
    this.intervals.push(setInterval(() => this.currentTime = new Date(), 1000));
    this.intervals.push(setInterval(() => { 
      if (!this.isChartPaused) {
        this.chartPoints.shift(); 
        this.chartPoints.push(30 + Math.random() * 50); 
      }
    }, 2500));
  }

  ngOnDestroy() { this.intervals.forEach(interval => clearInterval(interval)); }

  getChartPath() { return this.chartPoints.map((y, i) => `${20 + i * 40},${y}`).join(' '); }

  getChartFillPath() {
    const pts = this.chartPoints.map((y, i) => `${20 + i * 40},${y}`).join(' L');
    return `M${20},${this.chartPoints[0]} L${pts} L${20 + (this.chartPoints.length - 1) * 40},100 L20,100 Z`;
  }

  formatTime() {
    return this.currentTime.toLocaleString('en-US', { month: 'short', day: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }).toUpperCase();
  }

  toggleMarquee(event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
    this.isMarqueePaused = !this.isMarqueePaused;
  }

  toggleChart(event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
    this.isChartPaused = !this.isChartPaused;
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
