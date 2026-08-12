import { Product } from "./Product";
import { BoardpointDetail } from "./BoardpointDetail";
import { Company } from "./Company";
import { ProductDetails1 } from "./ProductDetails1";
import { FlightTypeDetails1 } from "./FlightTypeDetails1";

/**
 * travelProduct
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface TravelProduct {
    /** product */
    product?: Product;
    /** boardpointDetail */
    boardpointDetail?: BoardpointDetail;
    /** offpointDetail */
    offpointDetail?: BoardpointDetail;
    /** company */
    company?: Company;
    /** productDetails */
    productDetails?: ProductDetails1;
    /** flightTypeDetails */
    flightTypeDetails?: FlightTypeDetails1;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    processingIndicator?: string;
}
