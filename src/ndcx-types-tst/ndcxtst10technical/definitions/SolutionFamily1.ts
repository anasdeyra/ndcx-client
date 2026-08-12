import { FareDetails1 } from "./FareDetails1";
import { FareTypeGrouping1 } from "./FareTypeGrouping1";

/**
 * solutionFamily
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface SolutionFamily1 {
    /** AMA_EDICodesetType_Length1to3|xs:string|pattern */
    valueQualifier?: string;
    /** NumericInteger_Length1To15|xs:integer|pattern */
    value?: string;
    /** fareDetails */
    fareDetails?: FareDetails1;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    identityNumber?: string;
    /** fareTypeGrouping */
    fareTypeGrouping?: FareTypeGrouping1;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    rateCategory?: string;
}
