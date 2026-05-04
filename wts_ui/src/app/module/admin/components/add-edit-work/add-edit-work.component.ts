import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Location } from '@angular/common';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { AdminService } from 'src/app/services/admin/admin.service';
import { StorageService } from 'src/app/services/storage/storage.service';
import { KEYS } from 'src/app/constants';

@Component({
  selector: 'app-add-edit-work',
  templateUrl: './add-edit-work.component.html',
  styleUrls: ['./add-edit-work.component.scss']
})
export class AddEditWorkComponent {
  public taskList: Array<any> = []
  public repeatList: Array<any> = []
  public messageTypeList: Array<any> = []
  public priorityList: Array<any> = []
  public heading: String = "";
  public docUrl: String = "";
  public workId: any;
  public workData: any;
  public UserInfo: any;
  public scheduleForm!: FormGroup;
  priorities: string[] = ['Low', 'Medium', 'High'];

  constructor(
    private formBuilder: FormBuilder,
    private location: Location,
    private route: ActivatedRoute,
    private _AdminService: AdminService,
    private router: Router,
    private storageService: StorageService
  ) {
    this.route.queryParams.subscribe(params => {
      const itemId = params['id'];
      if (itemId) {
        this.workId = itemId;
        this.heading = "Work Schedule Update";
        // alert(this.workId)
        this.getWorkById(this.workId)
      } else {
        this.heading = "Work Schedule";
        this.getAllDropDownValue();
        this.addUpdateWorkForm('')
      }
    });
  }

  ngOnInit() {
    let Info = this.storageService.getFromLocalStorage(KEYS.USER_INFO)
    this.UserInfo = JSON.parse(Info ? Info : "")
  }

  public addUpdateWorkForm(data?: any) {
    let formData = data;
    this.docUrl = formData?.document;
    this.scheduleForm = this.formBuilder.group({
      startDate: [formData?.startDate || '', Validators.required],
      startTime: [formData?.startTime || '', Validators.required],
      endDate: [formData?.endDate || '', Validators.required],
      endTime: [formData?.endTime || '', Validators.required],
      tasks: [formData?.tasks || '', Validators.required],
      remark: [formData?.remark || '', Validators.required],
      document: [''],
      repeat: [formData?.repeat || '', Validators.required],
      alertMedium: [formData?.alertMedium || '', Validators.required],
      workPriority: [formData?.workPriority || '', Validators.required]
    });
  }
  // public addUpdateWorkForm(data?: any) {
  //   let formData = data;
  //   this.docUrl = formData?.document;
  //   this.scheduleForm = this.formBuilder.group({
  //     startDate: [formData?.startDate || '', Validators.required],
  //     startTime: [formData?.startTime || '', Validators.required],
  //     endDate: [formData?.endDate || '', Validators.required],
  //     endTime: [formData?.endTime || '', Validators.required],
  //     tasks: [formData?.tasks || '', Validators.required],
  //     remark: [formData?.remark || '', Validators.required],
  //     document: [''],
  //     repeat: [formData?.repeat || '', Validators.required],
  //     alertMedium: [formData?.alertMedium || '', Validators.required],
  //     workPriority: [formData?.workPriority || '', Validators.required]
  //   });
  // }

  // public timeAdd(time: any) {
  //   const time1 = time
  //   const time2 = "05:30";
  //   const [hours1, minutes1] = time1.split(":").map(Number);
  //   const [hours2, minutes2] = time2.split(":").map(Number);
  //   const totalMinutes = hours1 * 60 + minutes1 + hours2 * 60 + minutes2;
  //   const newHours = Math.floor(totalMinutes / 60);
  //   const newMinutes = totalMinutes % 60;
  //   const result = `${String(newHours).padStart(2, "0")}:${String(newMinutes).padStart(2, "0")}`;
  //   return result;
  // }

  submitForm() {
    let UserId =  this.UserInfo._id
    if (this.scheduleForm.valid) {
      const formData = this.scheduleForm.value;
      // Here, you can implement code to save the formData to a database or perform other actions.
      let obj = {
        "userId": UserId,
        "startDate": formData.startDate,
        "startTime": formData.startTime,
        "endDate": formData.endDate,
        "endTime": formData.endTime,
        "tasks": formData.tasks,
        "remark": formData.remark,
        "document": "https://picsum.photos/200",
        "repeat": formData.repeat,
        "alertMedium": formData.alertMedium,
        "workPriority": formData.workPriority
      }
      this._AdminService.createWork(obj).subscribe((res: any) => {
        if (res.status === 'Success') {
          alert(res.message)
          this.scheduleForm.reset();
          this.router.navigate(['admin/work-list']);
        } else {
          alert(res.message)
        }
      })
    }
  }
  public goBack() {
    this.location.back();
  }
  public reset(): void {
    this.scheduleForm.reset();
  }

  public getAllDropDownValue() {
    this._AdminService.getTasks().subscribe((res: any) => {
      if (res.status === 'Success') {
        this.taskList = res.data;
      } else {
        alert(res.message)
      }
    })
    this._AdminService.getRepeat().subscribe((res: any) => {
      if (res.status === 'Success') {
        this.repeatList = res.data;
      } else {
        alert(res.message)
      }
    })
    this._AdminService.getMessageType().subscribe((res: any) => {
      if (res.status === 'Success') {
        this.messageTypeList = res.data;
      } else {
        alert(res.message)
      }
    })
    this._AdminService.getPriority().subscribe((res: any) => {
      if (res.status === 'Success') {
        this.priorityList = res.data;
      } else {
        alert(res.message)
      }
    })
  }

  public getWorkById(id: any) {
    this._AdminService.getWorkByIdE(id).subscribe((res: any) => {
      if (res.status === 'Success') {
        this.workData = res.data;
        this.getAllDropDownValue()
        this.addUpdateWorkForm(this.workData)
      } else {
        alert(res.message)
      }
    })
  }
}
