import { Document } from "./Document";

/**
 * manualFareDocument
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface ManualFareDocument {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    passengerType?: string;
    /** document */
    document?: Document;
    /** AlphaNumericString_Length1To49|xs:string|minLength,maxLength */
    freeflow?: string;
}
