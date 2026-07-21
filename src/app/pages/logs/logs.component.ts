import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Logs } from 'src/app/interfaces/logs/logs';
import { LogsService } from 'src/app/services/logs.service';

@Component({
  selector: 'app-logs',
  templateUrl: './logs.component.html',
  styleUrls: ['./logs.component.css']
})
export class LogsComponent implements OnInit {

  private logsService = inject(LogsService);
  private formBuilder = inject(FormBuilder);

  public logsList: Logs[] = []

  public formLogs: FormGroup = this.formBuilder.group({
    id: [],
    message: [],
    messageTemplate: [],
    level: [],
    timeStamp: [],
    exception: [],
    properties: []
  })

  ngOnInit(): void {
    this.GetLogs();
  }



  GetLogs() {
    this.logsService.GetLogs().subscribe({
      next: (logs: Logs[]) => {
        this.logsList = logs;
      }
    })
  }

  PostLogs() {
    this.logsService.PostLogs(this.formLogs.value).subscribe({
      next: (value) => {
        alert(value.message);
      }
    })
  }

  PutLogs() {
    const log = this.formLogs.value
    this.logsService.PutLogs(
      log.id,
      log.message,
      log.messageTemplate,
      log.level,
      log.string,
      log.exception,
      log.properties,
      this.formLogs.value,).subscribe({
        next: (value) => {
          alert("Registro actualizado")
        },
        error: (err) => {
          console.log(err);
          alert(err.error);
        }
      });
  }
}
