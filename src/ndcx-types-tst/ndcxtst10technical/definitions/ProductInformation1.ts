import { Product4 } from "./Product4";
import { BoardpointDetail2 } from "./BoardpointDetail2";
import { Company2 } from "./Company2";
import { ProductDetails7 } from "./ProductDetails7";

/**
 * productInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRRET_21_1_1A`
 */
export interface ProductInformation1 {
    /** product */
    product?: Product4;
    /** boardpointDetail */
    boardpointDetail?: BoardpointDetail2;
    /** offpointDetail */
    offpointDetail?: BoardpointDetail2;
    /** company */
    company?: Company2;
    /** productDetails */
    productDetails?: ProductDetails7;
}
