import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class DeploymentService {

  constructor(private http: HttpClient) { }

  // these routes take the store's (or vendor's) own login, like /store
  private httpOptions() {
    return { headers: new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer '+localStorage.getItem('store_token') }) };
  }

  DEPLOY_DETAILS(storeId) { return this.http.get<any>(environment.ws_url+'/others/deploy?store_id='+storeId, this.httpOptions()); }
  UPDATE_DEPLOY_DETAILS(x) { return this.http.put<any>(environment.ws_url+'/others/deploy', x, this.httpOptions()); }

  PACKAGE_LIST(packageId, storeId) { return this.http.get<any>(environment.ws_url+'/others/packages?package_id='+packageId+'&store_id='+storeId); }
  PURCHASE_PLAN(x) { return this.http.post<any>(environment.ws_url+'/others/plan', x, this.httpOptions()); }
  CHANGE_PLAN(x) { return this.http.put<any>(environment.ws_url+'/others/plan', x, this.httpOptions()); }
  TRIAL_EXTEND(storeId) { return this.http.get<any>(environment.ws_url+'/others/trail_extend/'+storeId, this.httpOptions()); }

  UPDATE_STORE_LOGO(x) { return this.http.post<any>(environment.ws_url+'/logo_upload', x, this.httpOptions()); }
  LOGO_COLORS(x) { return this.http.post<any>(environment.ws_url+'/logo_colors', x, this.httpOptions()); }

  BILLING_DETAILS(x) { return this.http.post<any>(environment.ws_url+'/others/billing_details', x, this.httpOptions()); }
  BILLING_STMT(x) {
    let httpOptions = { headers: new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer '+localStorage.getItem('store_token') }) };
    return this.http.post<any>(environment.ws_url+'/store/billing_statement', x, httpOptions);
  }

  VENDOR_BILLING_DETAILS(x) { return this.http.post<any>(environment.ws_url+'/others/vendor_billing_details', x, this.httpOptions()); }

}