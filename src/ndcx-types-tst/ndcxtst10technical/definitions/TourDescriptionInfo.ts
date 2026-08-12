import { ProductDetails6 } from "./ProductDetails6";

/**
 * tourDescriptionInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TourDescriptionInfo {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    productArea?: string;
    /** productDetails */
    productDetails?: ProductDetails6;
}
