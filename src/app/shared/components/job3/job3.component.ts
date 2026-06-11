import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-job3',
  templateUrl: './job3.component.html',
  styleUrls: ['./job3.component.scss']
})
export class Job3Component implements OnInit {

  @ViewChild('jobform3')jobform3!:NgForm

  constructor(private snackbar : MatSnackBar) { }

  ngOnInit(): void {
  }

  OnSubmit(){
    if(this.jobform3.valid){
      this.jobform3.reset()

      this.OpenSnackbar(`Job application form submited successfully...`)
    }
  }

  OpenSnackbar(msg:string){
    this.snackbar.open(msg,'close',{
      duration:3000,
      verticalPosition:'top',
      horizontalPosition:'right'
    })
  }

}
