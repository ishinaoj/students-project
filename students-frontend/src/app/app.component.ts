import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { StudentsService } from './students.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  students: any[] = [];
  student: any = null;
  courseStudents: any[] = [];
  course: string = "";

  constructor(private studentsService: StudentsService) {}

  ngOnInit() {
    this.loadAllStudents();
  }

  loadAllStudents() {
    this.studentsService.getStudents().subscribe(data => {
      this.students = data;
    });
  }

  getStudentById(id: number) {
    this.studentsService.getStudentById(id).subscribe(data => {
      this.student = data;
    });
  }

  filterByCourse() {
    this.studentsService.filterStudents(this.course).subscribe(data => {
      this.courseStudents = data;
    });
  }
}
