import { Product5 } from "./Product5";
import { BoardpointDetail3 } from "./BoardpointDetail3";
import { CompanyDetail1 } from "./CompanyDetail1";
import { ProductDetails8 } from "./ProductDetails8";

/**
 * travelProduct
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TNLRES_00_1_1A`
 */
export interface TravelProduct2 {
    /** product */
    product?: Product5;
    /** boardpointDetail */
    boardpointDetail?: BoardpointDetail3;
    /** offpointDetail */
    offpointDetail?: BoardpointDetail3;
    /** companyDetail */
    companyDetail?: CompanyDetail1;
    /** productDetails */
    productDetails?: ProductDetails8;
}
