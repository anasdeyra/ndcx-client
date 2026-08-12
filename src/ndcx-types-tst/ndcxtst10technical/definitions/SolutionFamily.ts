import { FareDetails } from "./FareDetails";
import { FareTypeGrouping } from "./FareTypeGrouping";

/**
 * solutionFamily
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface SolutionFamily {
    /** AMA_EDICodesetType_Length1to3|xs:string|pattern */
    valueQualifier?: string;
    /** NumericInteger_Length1To15|xs:integer|pattern */
    value?: string;
    /** fareDetails */
    fareDetails?: FareDetails;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    identityNumber?: string;
    /** fareTypeGrouping */
    fareTypeGrouping?: FareTypeGrouping;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    rateCategory?: string;
}
