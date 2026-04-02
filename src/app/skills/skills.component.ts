import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  imports: [],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent {

  showSkill = false;

  toggleSkill() {
    this.showSkill = !this.showSkill;
  }

}
