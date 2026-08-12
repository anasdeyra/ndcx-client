import { FreetextDetail2 } from "./FreetextDetail2";

/**
 * freeFormText
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface FreeFormText {
    /** freetextDetail */
    freetextDetail?: FreetextDetail2;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    text?: Array<string>;
}
