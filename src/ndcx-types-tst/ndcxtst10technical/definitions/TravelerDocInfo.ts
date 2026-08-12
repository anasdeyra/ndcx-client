import { DocumentDetails1 } from "./DocumentDetails1";

/**
 * travelerDocInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TravelerDocInfo {
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    birthDate?: string;
    /** documentDetails */
    documentDetails?: DocumentDetails1;
}
