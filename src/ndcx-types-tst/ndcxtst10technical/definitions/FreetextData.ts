import { FreetextDetail1 } from "./FreetextDetail1";

/**
 * freetextData
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface FreetextData {
    /** freetextDetail */
    freetextDetail?: FreetextDetail1;
    /** AlphaNumericString_Length1To999|xs:string|minLength,maxLength */
    longFreetext?: string;
}
