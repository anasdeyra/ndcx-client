import { CommercialFamilyDetails1 } from "./CommercialFamilyDetails1";
import { Services } from "./Services";

/**
 * familyInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface FamilyInformation2 {
    /** NumericInteger_Length1To3|xs:integer|pattern */
    refNumber?: string;
    /** AlphaNumericString_Length1To30|xs:string|minLength,maxLength */
    fareFamilyname?: string;
    /** NumericInteger_Length1To4|xs:integer|pattern */
    hierarchy?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    cabin?: string;
    /** commercialFamilyDetails[] */
    commercialFamilyDetails?: Array<CommercialFamilyDetails1>;
    /** AlphaNumericString_Length1To100|xs:string|minLength,maxLength */
    description?: string;
    /** AlphaNumericString_Length2To3|xs:string|minLength,maxLength */
    carrier?: string;
    /** services[] */
    services?: Array<Services>;
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    bookingClass?: Array<string>;
}
