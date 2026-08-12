import { Issue } from "./Issue";

/**
 * originalIssue
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface OriginalIssue {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    passengerType?: string;
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    voucherIndicator?: string;
    /** issue[] */
    issue?: Array<Issue>;
    /** NumericDecimal_Length1To10|xs:decimal */
    baseFare?: number;
    /** NumericDecimal_Length1To10|xs:decimal */
    totalTax?: number;
    /** NumericDecimal_Length1To10|xs:decimal */
    penalty?: number;
    /** AlphaNumericString_Length1To126|xs:string|minLength,maxLength */
    freeflow?: string;
}
