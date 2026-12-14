import { Component } from '@angular/core';
import { quiz1 } from '../Data/Quiz1data';
import { QuestionComponent } from '../question/question.component';
import { PaginationComponent } from '../pagination/pagination.component';
import { Quiz } from '../models/Quiz';
import { ConfigComponent } from '../config/config.component';

@Component({
  selector: 'app-quiz',
  imports: [QuestionComponent, PaginationComponent, ConfigComponent],
  templateUrl: './quiz.component.html',
  styleUrl: './quiz.component.css'
})
export class QuizComponent {

  quizdata:Quiz=new Quiz(quiz1);
  display="quiz";

  page=0;
  recuper(p:number){
    console.log(" quizdata",this.quizdata);
    console.log(" recuoperation ds le parant page",p);
    this.page = p;
  }
}
