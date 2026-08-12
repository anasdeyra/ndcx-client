import { Security } from "./Security";
import { SecurityInfo } from "./SecurityInfo";

/**
 * pnrSecurity
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface PnrSecurity {
    /** security[] */
    security?: Array<Security>;
    /** securityInfo */
    securityInfo?: SecurityInfo;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    indicator?: string;
}
