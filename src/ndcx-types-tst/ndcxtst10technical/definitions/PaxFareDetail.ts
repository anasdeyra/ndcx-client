import { CodeShareDetails } from "./CodeShareDetails";
import { MonetaryDetail } from "./MonetaryDetail";
import { PriceTicketing } from "./PriceTicketing";

/**
 * paxFareDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface PaxFareDetail {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    paxFareNum?: string;
    /** NumericDecimal_Length1To18|xs:decimal */
    totalFareAmount?: number;
    /** NumericDecimal_Length1To18|xs:decimal */
    totalTaxAmount?: number;
    /** codeShareDetails[] */
    codeShareDetails?: Array<CodeShareDetails>;
    /** monetaryDetails[] */
    monetaryDetails?: Array<MonetaryDetail>;
    /** pricingTicketing */
    pricingTicketing?: PriceTicketing;
}
