import { CommercialFamilyDetails3 } from "./CommercialFamilyDetails3";

/**
 * fareFamilyDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface FareFamilyDetails1 {
    /** AlphaNumericString_Length1To30|xs:string|minLength,maxLength */
    fareFamilyname?: string;
    /** NumericInteger_Length1To4|xs:integer|pattern */
    hierarchy?: string;
    /** commercialFamilyDetails[] */
    commercialFamilyDetails?: Array<CommercialFamilyDetails3>;
}
