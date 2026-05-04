import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SuperAdminComponent } from './module/super-admin/super-admin.component';
import { AdminModule } from './module/admin/admin.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CoreModule } from "./module/core/core.module";
import { ToastrModule } from 'ngx-toastr';
import { AuthGuardService, InterceptorService } from './services';
import { HTTP_INTERCEPTORS } from '@angular/common/http';

@NgModule({
    declarations: [
        AppComponent,
        SuperAdminComponent
    ],
    providers: [
        {
            provide: HTTP_INTERCEPTORS,
            useClass: InterceptorService,
            multi: true,
        },
        AuthGuardService,
    ],
    bootstrap: [AppComponent],
    imports: [
        BrowserModule,
        AppRoutingModule,
        AdminModule,
        BrowserAnimationsModule,
        CoreModule,
        ToastrModule.forRoot({preventDuplicates: true}),
    ]
})
export class AppModule { }
