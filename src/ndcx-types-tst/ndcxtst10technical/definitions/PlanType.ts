import { CountryInfo } from "./CountryInfo";

/**
 * planType
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface PlanType {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    tripType?: string;
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    tourOperator?: string;
    /** countryInfo */
    countryInfo?: CountryInfo;
}
