import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CompAComponent } from './radioGroup/comp-a/comp-a.component';
import { CompBComponent } from './radioGroup/comp-b/comp-b.component';
import { FormsModule } from '@angular/forms';
import { LifeCycle1Component } from './life-cycle/life-cycle1/life-cycle1.component';
import { TemplateRefVarComponent } from './template-ref-var/template-ref-var.component';
import { NgStyle1Component } from './ng-style1/ng-style1.component';
import { NgClass1Component } from './ng-class1/ng-class1.component';
import { TextBoxColorComponent } from './text-box-color/text-box-color.component';
import { TogglePasswordComponent } from './toggle-password/toggle-password.component';
import { ToggleSectionComponent } from './toggle-section/toggle-section.component';
import { ParentABComponent } from './subject/parent-ab/parent-ab.component';
import { CompCComponent } from './subject/comp-c/comp-c.component';
import { CompDComponent } from './subject/comp-d/comp-d.component';
import { ForkJoinComponent } from './fork-join/fork-join.component';
import { HttpClientModule } from '@angular/common/http';
import { ShowMShowLComponent } from './show-m-show-l/show-m-show-l.component';

@NgModule({
  declarations: [
    AppComponent,
    CompAComponent,
    CompBComponent,
    LifeCycle1Component,
    TemplateRefVarComponent,
    NgStyle1Component,
    NgClass1Component,
    TextBoxColorComponent,
    TogglePasswordComponent,
    ToggleSectionComponent,
    ParentABComponent,
    CompCComponent,
    CompDComponent,
    ForkJoinComponent,
    ShowMShowLComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
