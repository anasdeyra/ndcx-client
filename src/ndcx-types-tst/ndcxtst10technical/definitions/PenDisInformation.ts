import { PenDisData } from "./PenDisData";

/**
 * penDisInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface PenDisInformation {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    infoQualifier?: string;
    /** penDisData[] */
    penDisData?: Array<PenDisData>;
}
