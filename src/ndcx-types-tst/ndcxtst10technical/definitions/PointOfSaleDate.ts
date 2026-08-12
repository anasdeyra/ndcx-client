import { BeginDateTime2 } from "./BeginDateTime2";

/**
 * pointOfSaleDate
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface PointOfSaleDate {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    timeMode?: string;
    /** dateTime */
    dateTime?: BeginDateTime2;
}
