import { DateTime2 } from "./DateTime2";

/**
 * expireInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface ExpireInfo {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    businessSemantic?: string;
    /** dateTime */
    dateTime?: DateTime2;
}
