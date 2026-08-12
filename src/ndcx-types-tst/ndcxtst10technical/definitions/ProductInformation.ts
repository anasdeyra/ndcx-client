import { CabinProduct3 } from "./CabinProduct3";
import { FareProductDetail3 } from "./FareProductDetail3";
import { ContextDetails2 } from "./ContextDetails2";

/**
 * productInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface ProductInformation {
    /** cabinProduct[] */
    cabinProduct?: Array<CabinProduct3>;
    /** fareProductDetail */
    fareProductDetail?: FareProductDetail3;
    /** AlphaNumericString_Length1To20|xs:string|minLength,maxLength */
    corporateId?: Array<string>;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    breakPoint?: string;
    /** contextDetails */
    contextDetails?: ContextDetails2;
}
