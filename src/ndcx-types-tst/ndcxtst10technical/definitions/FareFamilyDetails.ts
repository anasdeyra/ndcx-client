import { CommercialFamilyDetails2 } from "./CommercialFamilyDetails2";

/**
 * fareFamilyDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface FareFamilyDetails {
    /** AlphaNumericString_Length1To30|xs:string|minLength,maxLength */
    fareFamilyname?: string;
    /** NumericInteger_Length1To4|xs:integer|pattern */
    hierarchy?: string;
    /** commercialFamilyDetails[] */
    commercialFamilyDetails?: Array<CommercialFamilyDetails2>;
}
