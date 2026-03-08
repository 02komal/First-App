import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable, observable} from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class EventService {

    private apiUrl = 'http://localhost:5000/api/events';

    constructor(private http: HttpClient) {}

    createEvent(eventData: any){
        return this.http.post(this.apiUrl, eventData);
    }

    /*getEvents() { 
        return this.http.get<any>[]>(this.apiUrl);
    }*/

    getEvents(): Observable<any> {
        return this.http.get(this.apiUrl);
    }

    deleteEvent(id: string): Observable<any> {
        return this.http.delete('${this.apiUrl}/${id}');
    }




}