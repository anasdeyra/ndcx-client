import { MonetaryInfo } from "./MonetaryInfo";
import { TaxFields } from "./TaxFields";

/**
 * fareData
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface FareData {
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    issueIdentifier?: string;
    /** monetaryInfo[] */
    monetaryInfo?: Array<MonetaryInfo>;
    /** taxFields[] */
    taxFields?: Array<TaxFields>;
}
