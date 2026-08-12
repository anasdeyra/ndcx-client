import { NewFopsDetails } from "./NewFopsDetails";
import { ExtFop } from "./ExtFop";

/**
 * fopExtension
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface FopExtension {
    /** NumericInteger_Length1To2|xs:integer|pattern */
    fopSequenceNumber?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    passengerType?: string;
    /** newFopsDetails */
    newFopsDetails?: NewFopsDetails;
    /** extFOP[] */
    extFOP?: Array<ExtFop>;
}
