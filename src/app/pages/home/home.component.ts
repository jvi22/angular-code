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
  clients = ['RAMCO', 'Mercedes-Benz', 'NBA', 'Santander', 'Shell', 'SIEMENS', 'TOYOTA'];
  cpuUsage = 0.0;
  ramUsage = 2.15;
  currentTime = new Date();
  chartPoints: number[] = [80, 75, 82, 70, 45, 50, 55, 40, 60, 65];
  private intervals: any[] = [];

  ngOnInit() {
    this.intervals.push(setInterval(() => this.cpuUsage = parseFloat((Math.random() * 15).toFixed(1)), 2000));
    this.intervals.push(setInterval(() => this.ramUsage = parseFloat((2.0 + Math.random() * 0.5).toFixed(2)), 3000));
    this.intervals.push(setInterval(() => this.currentTime = new Date(), 1000));
    this.intervals.push(setInterval(() => { this.chartPoints.shift(); this.chartPoints.push(30 + Math.random() * 50); }, 2500));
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
}
