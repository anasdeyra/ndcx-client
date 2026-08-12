import { Product1 } from "./Product1";
import { BoardpointDetail1 } from "./BoardpointDetail1";
import { CompanyDetail } from "./CompanyDetail";
import { ProductDetails2 } from "./ProductDetails2";
import { TypeDetail } from "./TypeDetail";

/**
 * travelProduct
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TravelProduct1 {
    /** product */
    product?: Product1;
    /** boardpointDetail */
    boardpointDetail?: BoardpointDetail1;
    /** offpointDetail */
    offpointDetail?: BoardpointDetail1;
    /** companyDetail */
    companyDetail?: CompanyDetail;
    /** productDetails */
    productDetails?: ProductDetails2;
    /** typeDetail */
    typeDetail?: TypeDetail;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    processingIndicator?: string;
}
