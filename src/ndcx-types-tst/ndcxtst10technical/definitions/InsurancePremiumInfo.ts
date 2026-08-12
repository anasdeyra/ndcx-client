import { CreditCardDetails } from "./CreditCardDetails";

/**
 * insurancePremiumInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface InsurancePremiumInfo {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    currency?: string;
    /** NumericDecimal_Length1To18|xs:decimal */
    amount?: number;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    supplementaryInformation?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    sexCode?: string;
    /** creditCardDetails[] */
    creditCardDetails?: Array<CreditCardDetails>;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    totalPremiumCurrency?: string;
    /** NumericDecimal_Length1To18|xs:decimal */
    totalPremium?: number;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    futureCurrency?: string;
    /** NumericDecimal_Length1To18|xs:decimal */
    futureAmount?: number;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    fareType?: string;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    travelerName?: string;
}
