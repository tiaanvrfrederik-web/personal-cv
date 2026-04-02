import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { ExperienceComponent } from './experience/experience.component';
import { EducationComponent } from './education/education.component';
import { SkillsComponent } from './skills/skills.component';
import { ContactComponent } from './contact/contact.component';
import { HobbiesComponent } from './hobbies/hobbies.component';
import { LatestProjectsComponent } from './latest-projects/latest-projects.component';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, ExperienceComponent, EducationComponent, LatestProjectsComponent, SkillsComponent, ContactComponent, HobbiesComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'tiaan-cv';
}
