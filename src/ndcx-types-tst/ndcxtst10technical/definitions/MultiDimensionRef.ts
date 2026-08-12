import { DimensionDetail } from "./DimensionDetail";

/**
 * multiDimensionRef
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface MultiDimensionRef {
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    identifier?: string;
    /** dimensionDetail[] */
    dimensionDetail?: Array<DimensionDetail>;
}
