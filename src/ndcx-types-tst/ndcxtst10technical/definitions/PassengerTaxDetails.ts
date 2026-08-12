import { TaxDetails } from "./TaxDetails";

/**
 * passengerTaxDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface PassengerTaxDetails {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    taxCategory?: string;
    /** taxDetails[] */
    taxDetails?: Array<TaxDetails>;
}
