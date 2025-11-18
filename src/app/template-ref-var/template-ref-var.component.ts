import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-template-ref-var',
  templateUrl: './template-ref-var.component.html',
  styleUrls: ['./template-ref-var.component.css']
})
export class TemplateRefVarComponent {

  @ViewChild("trf") myTxt!:ElementRef;

  inpValue:string="";

  Read(){
    this.inpValue=this.myTxt.nativeElement.value;
    debugger;
  }
}
