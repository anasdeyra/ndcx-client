import { CommercialFamilyDetails } from "./CommercialFamilyDetails";

/**
 * familyInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface FamilyInformation {
    /** NumericInteger_Length1To3|xs:integer|pattern */
    refNumber?: string;
    /** AlphaNumericString_Length1To10|xs:string|minLength,maxLength */
    fareFamilyname?: string;
    /** NumericInteger_Length1To4|xs:integer|pattern */
    hierarchy?: string;
    /** commercialFamilyDetails[] */
    commercialFamilyDetails?: Array<CommercialFamilyDetails>;
}
