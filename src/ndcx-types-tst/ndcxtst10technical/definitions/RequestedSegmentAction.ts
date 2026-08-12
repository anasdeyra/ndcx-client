import { ProductDetails } from "./ProductDetails";

/**
 * requestedSegmentAction
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface RequestedSegmentAction {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    actionRequestCode?: string;
    /** productDetails */
    productDetails?: ProductDetails;
}
