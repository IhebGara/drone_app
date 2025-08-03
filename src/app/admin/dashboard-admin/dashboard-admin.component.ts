import { Component, AfterViewInit } from '@angular/core';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-dashboard-admin',
  templateUrl: './dashboard-admin.component.html',
  styleUrls: ['./dashboard-admin.component.scss']
})
export class DashboardAdminComponent implements AfterViewInit {
  loading = true;

  timeLabels: string[] = [];
  data = {
    altitude: [] as number[],
    speed: [] as number[],
    cameraUpFlow: [] as number[],
    cameraDownFlow: [] as number[],
    motorTempLeft: [] as number[],
    motorTempRight: [] as number[],
    processorTemp: [] as number[],
    rotationLeft: [] as number[],
    rotationRight: [] as number[],
    batteryStatus: [] as number[],
    altitudeLongitude: [] as number[],
    altitudeZenith: [] as number[],
    gpsLatitude: [] as number[],
    gpsLongitude: [] as number[],
  };
  totalFlights = 0;
  kilometersTraveled = 0;
  averageSpeed = 0;
  flightDuration = 0;
  ngAfterViewInit(): void {
    this.generateRandomFlightData();
    this.computeSummaryStats();
    this.renderAllCharts();
    this.loading = false;
  }

  computeSummaryStats() {
    this.totalFlights = this.random(1, 5); // Example: 1–5 flights per day
    this.kilometersTraveled = this.random(300, 1200); // Distance in km
    const speedSum = this.data.speed.reduce((acc, val) => acc + val, 0);
    this.averageSpeed = Math.round(speedSum / this.data.speed.length);
    this.flightDuration = this.data.speed.length * 2; // Each label is 2 hours apart
  }
  generateRandomFlightData() {
    this.timeLabels = [];

    for (let hour = 0; hour < 24; hour += 2) {
      const label = `${hour.toString().padStart(2, '0')}:00`;
      this.timeLabels.push(label);

      this.data.altitude.push(this.random(32000, 38000));
      this.data.speed.push(this.random(500, 580));
      this.data.cameraUpFlow.push(this.random(60, 100));  // %
      this.data.cameraDownFlow.push(this.random(60, 100)); // %
      this.data.motorTempLeft.push(this.random(100, 150));
      this.data.motorTempRight.push(this.random(100, 150));
      this.data.processorTemp.push(this.random(60, 90));
      this.data.rotationLeft.push(this.random(2000, 3000));
      this.data.rotationRight.push(this.random(2000, 3000));
      this.data.batteryStatus.push(this.random(30, 100));
      this.data.altitudeLongitude.push(this.random(-180, 180));
      this.data.altitudeZenith.push(this.random(0, 90));
      this.data.gpsLatitude.push(this.random(-90, 90));
      this.data.gpsLongitude.push(this.random(-180, 180));
    }
  }

  random(min: number, max: number): number {
    return Math.round(Math.random() * (max - min) + min);
  }

  renderAllCharts() {
    this.createLineChart('altitudeChart', 'Altitude (ft)', this.data.altitude, 'rgba(0, 123, 255, 1)');
    this.createLineChart('speedChart', 'Speed (knots)', this.data.speed, 'rgba(40, 167, 69, 1)');
    this.createLineChart('cameraUpChart', 'Camera Flow Up (%)', this.data.cameraUpFlow, 'rgba(255, 206, 86, 1)');
    this.createLineChart('cameraDownChart', 'Camera Flow Down (%)', this.data.cameraDownFlow, 'rgba(255, 159, 64, 1)');
    this.createLineChart('motorTempLeftChart', 'Left Motor Temp (°C)', this.data.motorTempLeft, 'rgba(255, 99, 132, 1)');
    this.createLineChart('motorTempRightChart', 'Right Motor Temp (°C)', this.data.motorTempRight, 'rgba(153, 102, 255, 1)');
    this.createLineChart('processorTempChart', 'Processor Temp (°C)', this.data.processorTemp, 'rgba(54, 162, 235, 1)');
    this.createLineChart('rotationLeftChart', 'Left Rotations (RPM)', this.data.rotationLeft, 'rgba(255, 205, 86, 1)');
    this.createLineChart('rotationRightChart', 'Right Rotations (RPM)', this.data.rotationRight, 'rgba(201, 203, 207, 1)');
    this.createLineChart('batteryChart', 'Battery (%)', this.data.batteryStatus, 'rgba(75, 192, 192, 1)');
    this.createLineChart('altLongChart', 'Altitude Longitude (°)', this.data.altitudeLongitude, 'rgba(0, 0, 0, 0.8)');
    this.createLineChart('altZenithChart', 'Zenith Angle (°)', this.data.altitudeZenith, 'rgba(100, 255, 100, 0.8)');
    this.createLineChart('gpsLatChart', 'GPS Latitude', this.data.gpsLatitude, 'rgba(255, 87, 34, 1)');
    this.createLineChart('gpsLongChart', 'GPS Longitude', this.data.gpsLongitude, 'rgba(63, 81, 181, 1)');
  }

  createLineChart(canvasId: string, label: string, dataset: number[], color: string) {
    const canvas = document.getElementById(canvasId) as HTMLCanvasElement;
    if (!canvas) return;

    new Chart(canvas, {
      type: 'line',
      data: {
        labels: this.timeLabels,
        datasets: [{
          label,
          data: dataset,
          backgroundColor:'transparent',
          borderColor: color,
          borderWidth: 2,
          fill: true,
          tension: 0.3,
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'top' },
          title: { display: true, text: label }
        },
        scales: {
          y: { beginAtZero: false }
        }
      }
    });
  }
}
