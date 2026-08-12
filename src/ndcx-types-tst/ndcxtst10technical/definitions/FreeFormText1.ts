import { FreetextDetail3 } from "./FreetextDetail3";

/**
 * freeFormText
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TNLRES_00_1_1A`
 */
export interface FreeFormText1 {
    /** freetextDetail */
    freetextDetail?: FreetextDetail3;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    text?: string;
}
