import { Security1 } from "./Security1";
import { SecurityInfo1 } from "./SecurityInfo1";

/**
 * pnrSecurity
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface PnrSecurity1 {
    /** security[] */
    security?: Array<Security1>;
    /** securityInfo */
    securityInfo?: SecurityInfo1;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    indicator?: string;
}
